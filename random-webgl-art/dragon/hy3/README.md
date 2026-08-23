# Celestial Wyrm — Infinite Alien Canyon

A self-contained, low-poly 3D WebGL experience: a glowing mythical sky-dragon
flies (banks, pitches, undulates) through an endless, surreal crystalline canyon.
Built with **Three.js r128** and tailored for low-power / integrated GPUs.

## Run it

No build step, no dependencies, no external assets. Just open the file:

```bash
# easiest: double-click
celestial-dragon.html

# or serve it (recommended for some browsers)
python3 -m http.server 8080
# then visit http://localhost:8080/celestial-dragon.html
```

> Three.js r128 is loaded from a CDN (`cdnjs`), so the first load needs internet.
> Everything else — geometry, materials, particles — is generated in code.

## Controls

| Input            | Action                                                        |
|------------------|---------------------------------------------------------------|
| **Mouse move** / **Drag (touch)** | Steer the wyrm left/right/up/down with banking tilt |
| **Click / Tap**  | **Speed Dash** — wings tuck, wind streaks spawn, FOV pulls back |
| **Space**        | Emit a burst of **starfire breath** particles from the mouth  |

## What's inside

- **The Wyrm** — a procedurally segmented spine (sine-wave undulation), two
  articulated flapping wings, glowing horns and eyes (emissive pulse), and a
  tapered low-poly body that realistically banks, pitches and yaws with flight.
- **Infinite Canyon** — towering faceted crystal pillars, floating archways and
  drifting shards stream past. Chunks are **recycled** (repositioned to the far
  distance once behind the camera) so the polygon count stays fixed and tiny.
- **Surreal Atmosphere** — twilight-indigo fog (`FogExp2`) hides the draw
  distance, a warm key light plus cyan rim light, and a point light that rides
  with the dragon so it always glows.
- **Particles** — lightweight `THREE.Points` spore/ember motes drift through the
  canyon; `LineSegments` wind streaks appear only during a dash.

## Performance notes (low GPU)

- Plain `MeshPhongMaterial` / `MeshLambertMaterial` style with `flatShading`.
- **No** heavy fragment shaders, **no** raymarching, **no** post-processing.
- Fixed, low triangle budget via chunk recycling and a small shared-material palette.
- Pixel ratio capped at 1.5; delta-time clamped for stable, smooth motion.

## Tuning

All major knobs live in the `CFG` object near the top of the `<script>`:

- `fogDensity`, `skyColor` — atmosphere
- `baseSpeed`, `dashSpeed` — flight speed
- `dragonSeg`, `segSpacing` — body length / smoothness
- `chunkLen`, `chunkCount` — canyon density & recycle distance
- `fovBase`, `fovDash` — camera feel

## Files

```
celestial-dragon.html   # the entire experience (HTML + CSS + JS inline)
README.md               # this file
```
