# Event Horizon — A Gravitational Study

A single-file, interactive WebGL artwork: a raymarched black hole with real
gravitational lensing, a procedural accretion disk, and relativistic Doppler
beaming. No libraries, no external assets — everything (noise, nebula, stars,
materials) is generated procedurally in GLSL.

## Run

Open `index.html` directly in any modern browser, or serve it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Works from `file://` too. No build step, no dependencies.

## Controls

| Action        | Effect                                              |
|---------------|-----------------------------------------------------|
| Move pointer  | Orbit the singularity (damped / fluid tracking)     |
| Click / Tap   | Release a chromatic shockwave + shift color palette |
| Scroll        | Dive closer to / pull back from the event horizon   |

A minimal title overlay fades out after a few seconds.

## How it works

- **Raymarching on a full-screen quad** with a single fragment shader.
- **Geodesic light bending** — each ray is integrated as
  `dir += -1.5 · h² · pos / r⁵ · dt`, a weak-field Schwarzschild approximation,
  so background stars and nebula are physically lensed around the shadow.
- **Accretion disk** in the equatorial plane: detected by plane-crossing during
  the march, shaded with fbm turbulence, a hot→cool temperature ramp, and
  Doppler beaming (`col *= 1 + 1.4·dot(tangentialVelocity, toCamera)`).
- **Post polish** (all in-shader): ACES tonemap, faux-bloom on bright disk
  emission, radial chromatic aberration, vignette, and film grain.

## Technical notes

- Pure WebGL 1 (GLSL ES 1.00); vertex + fragment shaders are inline `<script>`
  tags and compiled at load. Any shader error is shown on-screen instead of a
  blank canvas.
- `devicePixelRatio` is capped at 1.5 and the canvas resizes smoothly on
  window changes.
- 220 march steps per pixel; the costly integration runs once, and chromatic
  aberration is a cheap re-sample of the starfield for the R/B channels.

## Files

- `index.html` — the entire artwork.
