# Free Asset Hub & MCP Integration (`studio-brain/ASSET_HUB.md`)

Unified guide for pulling **free CC0 / open-source** SFX, 3D props, textures, HDRIs, rigged animations, vector icons, and Lottie motion graphics into `ricks-clips-kit`.

> **License Safety Law:** Always prefer **CC0 / open-source** assets for monetized YouTube Shorts & Reels. Never hardcode API keys in code or git — read strictly from environment variables (`LOS_API_KEY`, `PIXABAY_API_KEY`, `SKETCHFAB_API_KEY`).

---

## 1. Zero-Key CLI Built Into the Repo (`scripts/asset_hub.mjs`)

Run inside `ricks-clips/code/`:

```bash
# Vector icons for Explainer Cutaways & Overlay cards (200,000+ open-source SVGs, zero key)
node scripts/asset_hub.mjs icon-search gavel --prefix lucide --limit 8
node scripts/asset_hub.mjs icon-get lucide:gavel --out public/assets/icons/gavel.svg

# Realistic CC0 3D models, PBR textures, and HDRIs (Poly Haven, zero key)
node scripts/asset_hub.mjs poly-search table --type models --limit 8
node scripts/asset_hub.mjs poly-search brick --type textures --limit 8
node scripts/asset_hub.mjs poly-search night --type hdris --limit 5

# CC0 Sound Effects (Lots of Sounds public sample, zero key; full search uses LOS_API_KEY)
node scripts/asset_hub.mjs sfx-sample
node scripts/asset_hub.mjs sfx-search "door slam" --max-duration 3
```

---

## 2. Verified MCP Server Endpoints (Optional Live Agent Connection)

Copy the servers you want from [`mcp_assets.example.json`](mcp_assets.example.json) into your MCP client config (Cursor / Claude Desktop / Antigravity):

| Asset Layer | MCP Server | Endpoint / Command | Auth |
|---|---|---|---|
| **SFX (CC0, 12k+)** | Lots of Sounds | `https://api.lotsofsounds.com/mcp` (Streamable HTTP) | Free browse/search (no key); `x-api-key` for downloads |
| **Motion Graphics (Lottie)** | LottieFiles Official | `https://mcp.lottiefiles.com/mcp` (Streamable HTTP) | Free browser OAuth sign-in |
| **Vector Icons (200k+ SVG)** | Iconify Community | `npx -y @osmansiddiquer/iconify-mcp` | Zero key |
| **3D Models (Optional)** | Sketchfab Community | `gregkop/sketchfab-mcp-server` (GitHub) | `SKETCHFAB_API_KEY` |

---

## 3. Recommended Local CC0 Pack Folders (`public/assets/`)

For **zero-internet, deterministic rendering**, drop downloaded CC0 packs here:
- `public/assets/3d/characters/` — **Quaternius** (`quaternius.com`, CC0 `.glb`/`.gltf`) & **KayKit** (`kaylousberg.itch.io`, CC0 rigged characters)
- `public/assets/3d/props/` — **Poly Pizza** (`poly.pizza`), **3D Valley** (`3dvalley.com`), **Poly Haven** (`polyhaven.com`)
- `public/assets/icons/` — Downloaded SVGs via `asset_hub.mjs icon-get`
- `public/assets/lottie/` — Downloaded Lottie JSON/dotLottie files (use `Free` filter on `lottiefiles.com`)
- `public/sfx/meme/` (or `public/sfx/`) — CC0 SFX from **Lots of Sounds** / **Kenney** / **Pixabay**, normalized via `python src/engine/tools/sfx_synth.py --level <file>`
