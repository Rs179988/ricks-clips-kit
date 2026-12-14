#!/usr/bin/env node
/**
 * Stage 3 Gemini Audio Transcription & Exact Frame Alignment CLI.
 * Uses verified live Gemini transcription model `gemini-transcribe-1` via @google/genai (v1alpha).
 * Reads GEMINI_API_KEY strictly from environment (never hardcoded).
 */
import {AudioTranscriptionConfigMode, GoogleGenAI, createPartFromBase64, createPartFromUri} from '@google/genai';
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export const GEMINI_TRANSCRIBE_MODEL = 'gemini-transcribe-1';

const USAGE = `Usage:
  node scripts/transcribe_gemini.mjs --input <audio.(wav|mp3|m4a|mpeg)> --out <words.json> [options]

Options:
  --input <path>      Required input audio file (never edited in timing/speed)
  --out <path>        Required output words.json path (writes <out>, .meta.json, .txt)
  --prep-wav <path>   Optional gain-only -16 LUFS 48kHz WAV export for Remotion public/<id>/voice.wav
  --script <path>     Optional script.txt to pass customVocabulary terms to gemini-transcribe-1
  --lang <code|auto>  Optional BCP-47 language code hint (e.g. en-US, hi-IN, or auto)
  --fps <number>      Frame rate for startFrame/endFrame metadata (default: 30)
  --help, -h          Show this help message`;

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(USAGE);
  process.exit(0);
}

const flag = (name, def = null) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};

const inputPath = flag('--input');
const outPath = flag('--out');
const prepWavPath = flag('--prep-wav');
const scriptPath = flag('--script');
const lang = flag('--lang', 'auto');
const fps = Number(flag('--fps', '30')) || 30;

if (!inputPath || !outPath) {
  console.error('Error: --input and --out are required.\n' + USAGE);
  process.exit(2);
}
if (!fs.existsSync(inputPath)) {
  console.error(`Input audio not found: ${inputPath}`);
  process.exit(1);
}

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
if (!apiKey) {
  console.error('Error: GEMINI_API_KEY (or GOOGLE_API_KEY) environment variable is not set.');
  process.exit(1);
}

function mimeFor(file) {
  const ext = path.extname(file).toLowerCase();
  if (ext === '.wav') return 'audio/wav';
  if (ext === '.mp3' || ext === '.mpeg') return 'audio/mp3';
  if (ext === '.m4a' || ext === '.aac') return 'audio/aac';
  if (ext === '.ogg') return 'audio/ogg';
  if (ext === '.flac') return 'audio/flac';
  return 'audio/mp3';
}

function parseOffsetSec(v) {
  if (typeof v === 'number') return v;
  if (typeof v !== 'string') return 0;
  const m = v.trim().match(/^(-?\d+(?:\.\d+)?)s?$/);
  return m ? Number(m[1]) : 0;
}

function prepVoiceGainOnly(src, dst) {
  fs.mkdirSync(path.dirname(dst), {recursive: true});
  const pass1 = spawnSync(
    'ffmpeg',
    ['-nostats', '-i', src, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'],
    {encoding: 'utf8'},
  );
  const stderr = pass1.stderr || '';
  const jStart = stderr.lastIndexOf('{');
  const jEnd = stderr.lastIndexOf('}');
  if (jStart < 0 || jEnd <= jStart) {
    throw new Error('Failed to measure loudness via ffmpeg loudnorm');
  }
  const L = JSON.parse(stderr.slice(jStart, jEnd + 1));
  const flt =
    `loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=${L.input_i}:measured_TP=${L.input_tp}:` +
    `measured_LRA=${L.input_lra}:measured_thresh=${L.input_thresh}:offset=${L.target_offset}:linear=true`;
  const pass2 = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', src, '-af', flt, '-ar', '48000', '-c:a', 'pcm_s16le', dst], {
    stdio: 'inherit',
  });
  if ((pass2.status ?? 1) !== 0) throw new Error('ffmpeg gain-only normalization failed');
}

function buildCustomVocab(file) {
  if (!file || !fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, 'utf8').replace(/\[[^\]]+\]/g, ' ');
  const tokens = raw
    .split(/\s+/)
    .map((t) => t.replace(/^[^A-Za-z0-9\u0900-\u097F]+|[^A-Za-z0-9\u0900-\u097F'-]+$/g, ''))
    .filter((t) => t.length >= 2);
  return [...new Set(tokens)].slice(0, 1000);
}

async function main() {
  if (prepWavPath) {
    prepVoiceGainOnly(inputPath, prepWavPath);
    console.log(`Prepared gain-only -16 LUFS WAV: ${prepWavPath}`);
  }

  const ai = new GoogleGenAI({apiKey, httpOptions: {apiVersion: 'v1alpha'}});
  const customVocabulary = buildCustomVocab(scriptPath);

  const fileSize = fs.statSync(inputPath).size;
  let uploaded = null;
  let audioPart = null;
  if (fileSize <= 18 * 1024 * 1024) {
    console.log(`Transcribing ${path.basename(inputPath)} inline via ${GEMINI_TRANSCRIBE_MODEL}...`);
    audioPart = createPartFromBase64(fs.readFileSync(inputPath).toString('base64'), mimeFor(inputPath));
  } else {
    console.log(`Uploading ${path.basename(inputPath)} for ${GEMINI_TRANSCRIBE_MODEL}...`);
    uploaded = await ai.files.upload({
      file: inputPath,
      config: {mimeType: mimeFor(inputPath)},
    });
    audioPart = createPartFromUri(uploaded.uri, uploaded.mimeType || mimeFor(inputPath));
  }

  try {
    const audioTranscriptionConfig = {
      mode: AudioTranscriptionConfigMode.VERBATIM,
      wordTimestamp: true,
      ...(lang && lang !== 'auto' ? {languageCodes: [lang]} : {}),
      ...(customVocabulary.length > 0 ? {customVocabulary} : {}),
    };

    const response = await ai.models.generateContent({
      model: GEMINI_TRANSCRIBE_MODEL,
      contents: [audioPart],
      config: {
        temperature: 0,
        audioTranscriptionConfig,
      },
    });

    const parts = response.candidates?.[0]?.content?.parts ?? [];
    const wordRecords = [];

    for (const part of parts) {
      const words = part?.audioTranscription?.words ?? part?.transcription?.words ?? [];
      for (const w of words) {
        const token = (w.word ?? '').trim();
        if (!token) continue;
        const s = Number(parseOffsetSec(w.startOffset ?? w.start_offset).toFixed(3));
        const rawEnd = parseOffsetSec(w.endOffset ?? w.end_offset);
        const e = Number(Math.max(rawEnd, s + 0.02).toFixed(3));
        wordRecords.push({
          w: token,
          s,
          e,
          p: 1.0,
          startFrame: Math.round(s * fps),
          endFrame: Math.round(e * fps),
        });
      }
    }

    if (wordRecords.length === 0) {
      throw new Error(
        `No structured word timestamps returned by ${GEMINI_TRANSCRIBE_MODEL}. Raw response text: ${(response.text || '').slice(0, 300)}`,
      );
    }

    const joined = wordRecords.map((x) => x.w).join(' ');
    const needsRoman = /[\u0900-\u097F\u0600-\u06FF]/.test(joined);
    const outDir = path.dirname(outPath);
    const base = outPath.replace(/\.json$/i, '');

    fs.mkdirSync(outDir, {recursive: true});
    fs.writeFileSync(outPath, JSON.stringify(wordRecords, null, 2), 'utf8');
    fs.writeFileSync(
      `${base}.meta.json`,
      JSON.stringify(
        {
          model: GEMINI_TRANSCRIBE_MODEL,
          fps,
          wordCount: wordRecords.length,
          needsRoman,
          languageHint: lang,
          durationSec: wordRecords[wordRecords.length - 1]?.e ?? 0,
        },
        null,
        2,
      ),
      'utf8',
    );
    fs.writeFileSync(`${base}.txt`, joined + '\n', 'utf8');

    console.log(
      `Transcribed ${wordRecords.length} words via ${GEMINI_TRANSCRIBE_MODEL} -> ${outPath} (${needsRoman ? 'run roman_hindi.py next' : 'Latin script ok'})`,
    );
  } finally {
    if (uploaded?.name) {
      await ai.files.delete({name: uploaded.name}).catch(() => {});
    }
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
