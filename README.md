# AI Video Studio MCP (`ai-video-studio-mcp`)

Modular **TypeScript MCP Server** built as an AI-first virtual studio (like CapCut / After Effects for coding agents) — designed to plug directly into **`ricks-clips-kit` v6.0** (`Three.js` / `React Three Fiber` / `Remotion`).

## Architecture
- `src/index.ts` — Stdio MCP server entrypoint (`@modelcontextprotocol/sdk`)
- `src/types.ts` — Studio state schema (`StudioProject`, `ShotNode`, `ActorNode`, `ProceduralPropNode`, `CameraKeyframe`, `SfxCue`, `AssetRecord`)
- `src/presets/cameraPresets.ts` — All **18 motivated camera presets** from `studio-brain/CAMERA_MOTION_LIBRARY.md` with automatic `roomBounds` clamping and anti-spam rules (`ORBIT_360_HERO` & `DOLLY_ZOOM_VERTIGO` capped at `1x/episode`)
- `src/store/studioState.ts` — In-memory project state with 20-step undo/snapshot history and JSON save/load
- `src/tools/sceneTools.ts` — `studio_init_project`, `studio_add_shot`, `studio_upsert_actor`, `studio_add_procedural_prop`, `studio_export_scene_tsx`
- `src/tools/cameraTools.ts` — `studio_list_camera_presets`, `studio_apply_camera_intent`, `studio_set_camera_keyframe`
- `src/tools/assetTools.ts` — `studio_register_asset`, `studio_search_assets`, `studio_add_sfx_cue`, `studio_scan_local_assets`
- `src/tools/qaTools.ts` — `studio_get_state`, `studio_undo`, `studio_save_project`, `studio_load_project`, `studio_validate_project`
- `src/tools/pcTools.ts` — **All-in-One PC + RTX GPU Bridge (`v0.3.0`):**
  - `pc_system_info` — Host PC specs + live `nvidia-smi` GPU probe
  - `pc_fs_list`, `pc_fs_read`, `pc_fs_write`, `pc_fs_search` — Fast local filesystem control
  - `pc_exec` — PowerShell (Windows) / Bash command runner with timeout protection
  - `pc_gpu_render` — Check RTX GPU / FFmpeg / NVENC readiness & launch `render_rtx.mjs --gl=angle`

## Security Note
When exposing `npm run start:http` over Cloudflare Tunnel / ngrok, **ALWAYS set `MCP_AUTH_TOKEN`** so nobody else can call `pc_exec` or access your files. Set `MCP_ALLOW_EXEC=0` to disable shell execution if you only want read/write + studio tools.

## Quick Start (Local Windows `C:\ai-video-studio-mcp` or Linux)
```bash
npm install
npm run build
npm start        # stdio mode (Antigravity / Gemini CLI / Cursor / Claude Desktop)
npm run start:http  # Streamable HTTP mode on http://127.0.0.1:8787/mcp
```

## 1. Local `stdio` MCP Config (Antigravity / Gemini CLI / Cursor / Claude Desktop)
```json
{
  "mcpServers": {
    "ai-video-studio": {
      "command": "node",
      "args": ["C:/ai-video-studio-mcp/dist/index.js"]
    }
  }
}
```

## 2. Remote Streamable HTTP Mode (Gemini Managed Agents / Interactions API)
Start the HTTP server (protecting it with a Bearer token):
```powershell
$env:PORT = "8787"
$env:HOST = "127.0.0.1"
$env:MCP_AUTH_TOKEN = "your-secret-token"
npm run start:http
```
- **MCP Endpoint:** `http://127.0.0.1:8787/mcp` (`POST`)
- **Health Check:** `http://127.0.0.1:8787/health` (`GET`)
- Expose via **Cloudflare Tunnel**, **ngrok**, or **Cloud Run** to get a public HTTPS URL (`https://<your-domain>/mcp`) for remote cloud agents.
