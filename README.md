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

## Quick Start (Local Windows `C:\ai-video-studio-mcp` or Linux)
```bash
npm install
npm run build
npm start
```

## MCP Client Config Example (Cursor / Claude Desktop / Antigravity)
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
