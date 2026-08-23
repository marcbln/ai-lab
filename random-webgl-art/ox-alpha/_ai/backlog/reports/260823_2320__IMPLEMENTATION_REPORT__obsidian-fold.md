# Implementation Report: OBSIDIAN FOLD

**Date:** 2026-08-23
**Plan:** `_ai/backlog/active/260823_2233__IMPLEMENTATION_PLAN__obsidian-fold.md`
**Result:** ✅ Complete — single-file `index.html`, no dependencies

## What was built

A raymarched kaleidoscopic Menger KIFS crystal in pure WebGL1:

- **Shader:** box-fold Menger DE (8 iterations) with animated pre-loop
  rotations; shockwave displacement injected into fold-space (3-wave ring
  buffer); orbit-trap + fresnel iridescent shading (cyan/violet body, amber
  camera-relative key light with soft shadows); AO; volumetric amber crest
  glow accumulated along the primary march; procedural star + fbm nebula
  background; ACES tonemap, saturation pass, vignette, film grain, radial
  chroma fringe.
- **JS:** damped spherical orbit camera (yaw/pitch/radius, idle auto-drift
  after 4 s), Pointer Events drag, wheel + two-pointer pinch zoom, click vs.
  drag disambiguation (<6 px, <350 ms), DPR-aware resize, adaptive render
  scale (1.0 ⇄ 0.66 via frame-time EMA), fading title/hint overlay.

## Deviations from plan

- Key light is camera-relative (upper-right of view) instead of a fixed
  world direction — fixed direction went flat as the camera orbited.
- True per-iteration kaleidoscopic rotation was dropped: it made the DE
  inexact and speckled the surface. Rotations happen once pre-loop (exact);
  the "kaleidoscopic" flavor comes from the animated pre-rotation + trap
  iridescence.
- Chromatic aberration implemented as radial channel-gain fringe rather than
  multi-sample CA (single-pass budget).

## Key bug found & fixed

`g_trap` (orbit-trap global) was overwritten by every `de()` call inside
`calcNormal` / `softShadow` / `calcAO`, so shading used a trap value from an
AO offset sample → heavy surface speckle. Fixed by calling `de(pos)` once at
the hit point and capturing the trap value before any secondary marches.

## Validation

Headless system Chromium + SwiftShader screenshots (1280×800):

- Static render: clean Menger structure, intended palette, no console/shader
  errors.
- Shockwave test (auto-fired at t=2 s): amber crest propagates correctly,
  geometry intact, no DE blowup.

Note: `--virtual-time-budget` hangs with rAF loops — use `--timeout=N` for
headless screenshots of animated pages.
