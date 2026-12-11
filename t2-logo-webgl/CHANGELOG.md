# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

This project lives in the `t2-logo-webgl/` directory of the `marcbln/ai-lab`
monorepo. No tags exist yet, so all history is collected under `[Unreleased]`
below; entries are derived from the commits that touched this directory
(initial commit `6b309ee` through `09e558c`, all dated 2026-12-11).

## [Unreleased]

### Added

- Initial T2 login background as a single self-contained `index.html` (raw
  WebGL1 + GLSL, no libraries and no build step): the glowing Topdata logo
  sits right-of-centre in 3D perspective on a dark navy scene, with light
  pouring leftward in god-ray shafts over layered fog and plasma, prod /
  staging / dev colour presets, and a parameter panel for hue, saturation,
  contrast, rays, glow, vignette and motion.
- Source assets for the artwork: the reference `t2-login-background.jpg` and
  the Topdata logo SVG.
- Random controls for exploring the shader parameters: a **random** footer
  button that randomizes every slider within tasteful ranges, plus `?rand=1`
  to randomize on load.
- Full-bleed double-border logo sources (`in/topdata-logo-square-with-border.svg`
  and its glow variant) archived in `in/`; the with-border SVG became the
  logo mask (see Changed).

### Changed

- Enforced one-way lighting: removed the rightward ray axis and tightened the
  behind-logo darkness mask, so nothing shines backward right of the plate or
  in the right-hand corners; also replaced discrete-tap ink glow with smooth
  glow computed from the blurred logo texture, on a fully opaque
  shader-computed backing plate.
- Refined the logo shading with continuous shared lighting and edge-aware ink
  colouring, initially with a dark groove ring around the logo.
- Rendered the logo with a luminous double border: swapped the old logo mask
  for the full-bleed square double-border SVG, tuned plate lighting, cyan ink
  and the glowing gap ring to match the reference, and resized the logo with
  shader offsets adjusted for the new mask geometry.

### Documentation

- Added `OUTCOME.md`, the outcome specification for the artwork: the target
  look, the non-negotiable rendering rules (light direction, opaque glass
  plates, no posterized banding, layered counter-flow motion), the motion
  layers, colour/environment presets, the parameter-panel and URL controls,
  the acceptance checklist, and the GLSL/headless-verification gotchas. Kept
  current in the later shading and double-border commits.

### Chores

- Moved the reference artwork and the original logo SVG into the `in/`
  source-assets folder.

[Unreleased]: https://github.com/marcbln/ai-lab/compare/6b309eeac39b72ed59d7d47fe1e0d391c9244e0f...HEAD
