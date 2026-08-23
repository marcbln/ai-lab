# Implementation Plan: OBSIDIAN FOLD

**Date:** 2026-08-23 22:33
**Type:** Creative WebGL artwork (single-file)
**Status:** Approved via brainstorming session

## Summary

A raymarched kaleidoscopic IFS crystal ("OBSIDIAN FOLD") in pure WebGL —
single `index.html`, no dependencies, no external assets.

## Design decisions (from brainstorm)

- **Direction:** Hyper-Geometric / Fractal
- **Stack:** Pure WebGL1, full-screen quad, all math in one fragment shader
- **Fractal:** Kaleidoscopic Menger Sierpinski (box-fold KIFS, ~8 iterations,
  slow animated twist per iteration for the "kaleidoscopic" flavor)
- **Palette:** Deep obsidian background, iridescent cyan/violet surfaces
  (orbit-trap + fresnel driven), warm amber rim/key light and shockwave crest
- **Interaction:** Damped pointer orbit (yaw/pitch/radius, idle auto-drift),
  click/tap spawns a shockwave that ripples through fold-space with an amber
  emissive crest; up to 3 concurrent waves. Scroll/pinch zoom.
- **Polish:** soft shadows, AO, fake bloom via emissive + ACES tonemap,
  vignette, film grain, radial channel-gain chroma fringe, procedural fbm
  nebula + star background.

## Tasks

1. Scaffold `index.html`: canvas CSS, overlay UI (title + hint, auto-fade),
   shader script blocks, JS bootstrap with GLSL error fallback message.
2. Fragment shader: hash/fbm helpers → DE (Menger KIFS + twist + shockwave
   displacement + orbit trap) → tetrahedron normal → march (step-scale reduced
   while shockwaves active) → shading (amber key w/ soft shadow, cyan fill,
   AO, fresnel iridescence, emissive crest) → nebula/star background → post
   (tonemap, vignette, grain, fringe).
3. JS layer: damped orbit camera (spherical), Pointer Events drag, wheel +
   two-pointer pinch zoom, click-vs-drag disambiguation (<6 px / <350 ms),
   shockwave ring buffer (3 slots) with world-space origin from click ray,
   resize with `devicePixelRatio` clamp, adaptive render scale (0.66/1.0 by
   rolling frame-time EMA).
4. Verification: headless system Chromium + SwiftShader screenshots
   (per `_ai/lessons_learned/2026-08-12-city-defender-e2e-playwright.md`);
   check non-black varied pixels + no console errors.

## Constraints

- Single self-contained file; runs from `file://`.
- No TODOs/placeholders; target 60 FPS on modern hardware.
- WebGL1 only for maximum compatibility.
