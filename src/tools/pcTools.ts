import { execFile, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

const execFileAsync = promisify(execFile);

const MAX_READ_BYTES = 200_000;
const MAX_OUTPUT_CHARS = 40_000;
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', '.remotion', '__pycache__', '.venv']);

function jsonText(data: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }] };
}

function truncate(str: string, max = MAX_OUTPUT_CHARS): string {
  if (str.length <= max) return str;
  return `${str.slice(0, max)}\n... [truncated ${str.length - max} chars]`;
}

async function probeNvidiaGpu(): Promise<{ available: boolean; raw: string }> {
  try {
    const { stdout } = await execFileAsync(
      'nvidia-smi',
      ['--query-gpu=name,memory.total,memory.free,utilization.gpu,temperature.gpu,driver_version', '--format=csv,noheader'],
      { timeout: 5000 },
    );
    return { available: true, raw: stdout.trim() };
  } catch {
    return { available: false, raw: 'nvidia-smi not found or no NVIDIA GPU detected' };
  }
}

function runShellCommand(
  command: string,
  cwd: string,
  timeoutSec: number,
): Promise<{ exitCode: number | null; stdout: string; stderr: string; durationMs: number; timedOut: boolean }> {
  return new Promise((resolve) => {
    const start = Date.now();
    const isWin = process.platform === 'win32';
    const shell = isWin ? 'powershell.exe' : '/bin/bash';
    const shellArgs = isWin ? ['-NoProfile', '-NonInteractive', '-Command', command] : ['-lc', command];

    const proc = spawn(shell, shellArgs, {
      cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    });

    let stdout = '';
    let stderr = '';
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      proc.kill('SIGKILL');
    }, timeoutSec * 1000);

    proc.stdout.on('data', (chunk: Buffer) => {
      if (stdout.length < MAX_OUTPUT_CHARS * 2) stdout += chunk.toString('utf8');
    });
    proc.stderr.on('data', (chunk: Buffer) => {
      if (stderr.length < MAX_OUTPUT_CHARS * 2) stderr += chunk.toString('utf8');
    });

    proc.on('close', (code) => {
      clearTimeout(timer);
      resolve({
        exitCode: code,
        stdout: truncate(stdout),
        stderr: truncate(stderr),
        durationMs: Date.now() - start,
        timedOut,
      });
    });

    proc.on('error', (err) => {
      clearTimeout(timer);
      resolve({
        exitCode: -1,
        stdout: truncate(stdout),
        stderr: truncate(err.message),
        durationMs: Date.now() - start,
        timedOut,
      });
    });
  });
}

export function registerPcTools(server: McpServer): void {
  server.tool(
    'pc_system_info',
    'Inspect host PC specs (OS, CPU, RAM, Node version, cwd) and NVIDIA RTX GPU status via nvidia-smi.',
    {},
    async () => {
      const gpu = await probeNvidiaGpu();
      return jsonText({
        platform: process.platform,
        arch: process.arch,
        hostname: os.hostname(),
        cpus: os.cpus().length,
        memoryTotalGB: Number((os.totalmem() / 1024 ** 3).toFixed(2)),
        memoryFreeGB: Number((os.freemem() / 1024 ** 3).toFixed(2)),
        nodeVersion: process.version,
        cwd: process.cwd(),
        execEnabled: process.env.MCP_ALLOW_EXEC !== '0',
        gpu,
      });
    },
  );

  server.tool(
    'pc_fs_list',
    'List files and directories inside a path on the host PC.',
    {
      dirPath: z.string().min(1),
      maxEntries: z.number().int().min(1).max(500).default(150),
    },
    async ({ dirPath, maxEntries }) => {
      const abs = path.resolve(dirPath);
      if (!fs.existsSync(abs)) return jsonText({ ok: false, error: `Directory not found: ${abs}` });
      const entries = fs.readdirSync(abs, { withFileTypes: true }).slice(0, maxEntries).map((e) => {
        const full = path.join(abs, e.name);
        let size: number | undefined;
        try {
          if (e.isFile()) size = fs.statSync(full).size;
        } catch {
          // ignore unreadable entries
        }
        return {
          name: e.name,
          type: e.isDirectory() ? 'dir' : 'file',
          ...(size !== undefined ? { size } : {}),
        };
      });
      return jsonText({ ok: true, dirPath: abs, count: entries.length, entries });
    },
  );

  server.tool(
    'pc_fs_read',
    'Read a text file from the host PC (optional 1-indexed line range, capped at 200KB).',
    {
      filePath: z.string().min(1),
      startLine: z.number().int().min(1).optional(),
      endLine: z.number().int().min(1).optional(),
    },
    async ({ filePath, startLine, endLine }) => {
      const abs = path.resolve(filePath);
      if (!fs.existsSync(abs)) return jsonText({ ok: false, error: `File not found: ${abs}` });
      const stat = fs.statSync(abs);
      if (stat.isDirectory()) return jsonText({ ok: false, error: `Path is a directory: ${abs}` });
      if (stat.size > MAX_READ_BYTES && !startLine && !endLine) {
        return jsonText({
          ok: false,
          error: `File too large (${stat.size} bytes). Pass startLine and endLine to slice.`,
        });
      }
      const raw = fs.readFileSync(abs, 'utf8');
      const lines = raw.split(/\r?\n/);
      const s = Math.max(1, startLine ?? 1);
      const e = Math.min(lines.length, endLine ?? lines.length);
      const sliced = lines.slice(s - 1, e).join('\n');
      return jsonText({
        ok: true,
        filePath: abs,
        totalLines: lines.length,
        range: [s, e],
        content: truncate(sliced),
      });
    },
  );

  server.tool(
    'pc_fs_write',
    'Create, overwrite, or append a text file on the host PC (auto-creates parent directories).',
    {
      filePath: z.string().min(1),
      content: z.string(),
      append: z.boolean().default(false),
    },
    async ({ filePath, content, append }) => {
      const abs = path.resolve(filePath);
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      if (append) fs.appendFileSync(abs, content, 'utf8');
      else fs.writeFileSync(abs, content, 'utf8');
      return jsonText({ ok: true, filePath: abs, bytes: Buffer.byteLength(content, 'utf8'), append });
    },
  );

  server.tool(
    'pc_fs_search',
    'Recursively search filenames (and optional text query) under a directory on the host PC.',
    {
      baseDir: z.string().min(1),
      pattern: z.string().min(1),
      searchContent: z.boolean().default(false),
      maxResults: z.number().int().min(1).max(200).default(50),
    },
    async ({ baseDir, pattern, searchContent, maxResults }) => {
      const abs = path.resolve(baseDir);
      if (!fs.existsSync(abs)) return jsonText({ ok: false, error: `Directory not found: ${abs}` });
      const needle = pattern.toLowerCase();
      const results: { file: string; line?: number; snippet?: string }[] = [];

      const walk = (dir: string, depth: number) => {
        if (depth > 6 || results.length >= maxResults) return;
        let entries: fs.Dirent[] = [];
        try {
          entries = fs.readdirSync(dir, { withFileTypes: true });
        } catch {
          return;
        }
        for (const entry of entries) {
          if (results.length >= maxResults) break;
          if (SKIP_DIRS.has(entry.name)) continue;
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full, depth + 1);
          } else if (!searchContent) {
            if (entry.name.toLowerCase().includes(needle)) {
              results.push({ file: path.relative(abs, full) });
            }
          } else {
            try {
              const stat = fs.statSync(full);
              if (stat.size > 500_000) continue;
              const text = fs.readFileSync(full, 'utf8');
              if (!text.toLowerCase().includes(needle)) continue;
              const lines = text.split(/\r?\n/);
              for (let i = 0; i < lines.length && results.length < maxResults; i++) {
                if (lines[i].toLowerCase().includes(needle)) {
                  results.push({
                    file: path.relative(abs, full),
                    line: i + 1,
                    snippet: lines[i].trim().slice(0, 180),
                  });
                }
              }
            } catch {
              // skip binary/unreadable files
            }
          }
        }
      };

      walk(abs, 0);
      return jsonText({ ok: true, baseDir: abs, count: results.length, results });
    },
  );

  server.tool(
    'pc_exec',
    'Execute a shell command (PowerShell on Windows, Bash on Linux/macOS) with timeout protection. Disabled only when MCP_ALLOW_EXEC=0.',
    {
      command: z.string().min(1),
      cwd: z.string().optional(),
      timeoutSec: z.number().int().min(1).max(300).default(60),
    },
    async ({ command, cwd, timeoutSec }) => {
      if (process.env.MCP_ALLOW_EXEC === '0') {
        return jsonText({ ok: false, error: 'pc_exec is disabled (MCP_ALLOW_EXEC=0).' });
      }
      const workDir = path.resolve(cwd ?? process.cwd());
      if (!fs.existsSync(workDir)) {
        return jsonText({ ok: false, error: `Working directory not found: ${workDir}` });
      }
      const result = await runShellCommand(command, workDir, timeoutSec);
      return jsonText({ ok: result.exitCode === 0 && !result.timedOut, cwd: workDir, ...result });
    },
  );

  server.tool(
    'pc_gpu_render',
    'Check RTX GPU / NVENC / FFmpeg readiness or trigger a local Remotion RTX ANGLE render for ricks-clips-kit.',
    {
      action: z.enum(['check', 'remotion_render']),
      projectDir: z.string().optional(),
      videoId: z.string().optional(),
      comp: z.string().default('Video'),
      crf: z.number().int().min(10).max(30).default(17),
      look: z.enum(['lite', 'full']).default('lite'),
      timeoutSec: z.number().int().min(30).max(300).default(300),
    },
    async ({ action, projectDir, videoId, comp, crf, look, timeoutSec }) => {
      if (action === 'check') {
        const gpu = await probeNvidiaGpu();
        let ffmpegVersion = 'not found';
        let nvencSupported = false;
        try {
          const { stdout } = await execFileAsync('ffmpeg', ['-version'], { timeout: 5000 });
          ffmpegVersion = stdout.split(/\r?\n/)[0] ?? 'installed';
          const { stdout: enc } = await execFileAsync('ffmpeg', ['-hide_banner', '-encoders'], { timeout: 5000 });
          nvencSupported = enc.includes('h264_nvenc');
        } catch {
          // ffmpeg not installed
        }
        return jsonText({
          ok: true,
          gpu,
          ffmpegVersion,
          nvencSupported,
          nodeVersion: process.version,
        });
      }

      if (process.env.MCP_ALLOW_EXEC === '0') {
        return jsonText({ ok: false, error: 'pc_gpu_render remotion_render disabled (MCP_ALLOW_EXEC=0).' });
      }
      if (!projectDir || !videoId) {
        return jsonText({ ok: false, error: 'projectDir and videoId are required for remotion_render.' });
      }
      const absDir = path.resolve(projectDir);
      if (!fs.existsSync(absDir)) {
        return jsonText({ ok: false, error: `projectDir not found: ${absDir}` });
      }
      const cmd = `node scripts/render_rtx.mjs --video ${videoId} --comp ${comp} --crf ${crf} --look ${look} --gl=angle`;
      const result = await runShellCommand(cmd, absDir, timeoutSec);
      return jsonText({ ok: result.exitCode === 0 && !result.timedOut, command: cmd, cwd: absDir, ...result });
    },
  );
}
