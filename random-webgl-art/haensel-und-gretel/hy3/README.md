# Hänsel und Gretel — Niedrig-Poly-Diorama

An interactive, low-hardware-overhead WebGL storybook built with **Three.js** +
**GSAP** + **Vite**. Four procedural fairytale dioramas (Der Wald, Das
Knusperhäuschen, Der Ofen, Der See) with cinematic camera glides, mouse parallax,
and clickable scene elements — all geometry is generated from Three.js primitives,
so no external 3D assets are downloaded.

> **No build step required to view it:** the app uses classic (non-module) scripts
> and loads Three.js/GSAP from a CDN, so you can just **double-click `index.html`**
> (it runs from `file://`). An internet connection is needed for the CDN libraries.

## Run it

**Option A — just open it (no install):**
Double-click `index.html`. It runs straight from `file://` (Three.js + GSAP load
from a CDN, so an internet connection is required).

**Option B — Vite dev server:**
```bash
npm install
npm run dev      # serves at http://localhost:5173
```

Build a static bundle into `dist/`:
```bash
npm run build
npm run preview
```

## How to explore

- **← / →** (or the *Zurück* / *Weiter* buttons) glide the camera to the next
  diorama.
- **Move the mouse** for a gentle parallax sway.
- **Click** the highlighted element in each scene:
  - *Der Wald* — the white pebbles pulse with light.
  - *Das Knusperhäuschen* — a low-poly candy crumb burst breaks off.
  - *Der Ofen* — the oven door swings open with a fiery spark burst.
  - *Der See* — ripples ring out across the water.

## Project layout

```
index.html              storybook overlay + canvas (loads CDN libs + app scripts)
src/main.js             renderer, fog, lights, raycasting, nav, loop
src/CameraController.js GSAP camera glides + mouse parallax
src/UI.js               chapter card + nav buttons
src/story.js            chapter text (DE/EN)
src/SceneBase.js        shared flat-shaded material + scene interface
src/scenes/             the four procedural diorama modules
src/styles/main.css     storybook aesthetic
```

> The app is written as classic (non-module) scripts so it runs directly from
> `file://` or any static server. Three.js is pinned to **r149** because the
> global/UMD build was dropped in later releases. `npm run build` copies `src/`
> into `dist/src` via a small copy step in `vite.config.js`.

GPU notes: `MeshStandardMaterial` / `MeshLambertMaterial` with `flatShading:true`,
native `scene.fog` for depth, no raymarching or heavy post-processing.
