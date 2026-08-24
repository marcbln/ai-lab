# OBSIDIAN FOLD

An interactive WebGL artwork: a raymarched kaleidoscopic Menger crystal
floating in an obsidian void — iridescent cyan/violet surfaces, warm amber
rim light, and shockwaves that ripple through fold-space.

Single self-contained `index.html` — no build step, no dependencies, no
external assets. Pure WebGL1 with everything (geometry, noise, materials,
post-processing) generated procedurally in one fragment shader.

## Run

Open `index.html` directly in any modern browser, or serve the folder:

```sh
python3 -m http.server 8080
```

Then visit <http://localhost:8080>.

## Controls

| Input        | Effect                                                    |
| ------------ | --------------------------------------------------------- |
| Drag         | Orbit the camera (damped, with idle auto-drift after 4 s) |
| Click / tap  | Fire a shockwave through the crystal (up to 3 stacked)    |
| Scroll       | Zoom in / out                                             |
| Pinch        | Zoom in / out (touch)                                     |
| `H`          | Show / hide the parameter panel                           |

The title overlay fades out after 5 s or on first interaction.

## Parameter panel

A collapsible panel (top-right, toggle with `H`) exposes:

- **Switches** — Metaballs (orbiting molten swarm on/off), Monochrome
  (black-and-white grade with filmic contrast).
- **Sliders** — twist speed, twist amount, fractal iterations, iridescence,
  key light intensity, shockwave power, exposure, film grain, auto-rotate
  speed.
- **Reset** — restores all defaults.

All values feed shader uniforms (or the camera loop) every frame; nothing
is baked in.

## How it works

- **Raymarching** — a full-screen quad runs one fragment shader with a
  distance estimator for a box-fold Menger KIFS (8 iterations, slow animated
  pre-rotation).
- **Metaballs** — seven pulsing molten blobs orbit the crystal on tilted
  elliptical paths, blended with it (and each other) via smooth-min so they
  gooey-merge and splash against the surface; they carry amber emissive
  shading and a volumetric halo. Switchable in the panel.
- **Shockwaves** — clicks inject a radial sine pulse into fold-space
  (3-wave uniform ring buffer); the wavefront carries an emissive amber
  crest accumulated volumetrically along each ray.
- **Shading** — orbit-trap + fresnel iridescence, camera-relative amber key
  light with soft shadows, ambient occlusion, ACES tonemap, saturation,
  vignette, film grain, radial chroma fringe.
- **Background** — procedural star field + fbm nebula.
- **Performance** — `devicePixelRatio`-aware resizing and an invisible
  adaptive render scale (1.0 ⇄ 0.66) driven by a frame-time EMA to hold
  60 FPS.

## Project docs

- Implementation plan: `_ai/backlog/active/260823_2233__IMPLEMENTATION_PLAN__obsidian-fold.md`
- Implementation report: `_ai/backlog/reports/260823_2320__IMPLEMENTATION_REPORT__obsidian-fold.md`
