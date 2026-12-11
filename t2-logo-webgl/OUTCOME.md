# T2 Login Background — Outcome Specification

**Status:** archived target / accepted look (2026-12-11)
**Deliverable:** `index.html` — single self-contained page, raw WebGL1 + GLSL, no libraries, no build step.
**Reference:** `t2-login-background.jpg` (Topdata login artwork) · Logo source: `topdata-logo-square-with-border.svg` from `/topdata/topdata-assets/src/logo/` (archived copy in `in/`, embedded verbatim in the page, rasterized at runtime). Do NOT use `topdata-logo-square.svg` — see Rule 2.

Run: open `index.html` directly, or `python3 -m http.server 8080` in this folder.

---

## The result we want (one paragraph)

A dark, deep-navy scene in which the glowing Topdata logo sits right-of-centre like a
lit window in 3D perspective. Light pours **out of the logo toward the left** —
a soft horizontal inlet streak, broad volumetric god-ray wedges to the top-left
and bottom-left, and layered fog/plasma that drifts like solar wind. The logo's
own plates are solid mid-blue gradient glass with thin neon-cyan frame/diagonal
lines and a luminous gap ring between the double frames. **Nothing shines backward:**
right of the plate and in both right-hand corners the scene stays near-black.
The whole artwork recolors per environment (prod blue / staging amber / dev
teal) via a hue shift, and a small parameter panel exposes hue, saturation,
contrast, rays, glow, vignette and motion.

## Non-negotiable rules (learned the hard way — do not regress)

1. **Light direction is one-way (forward/leftward).**
   No rays may shine backward — nothing right of the plate, above-right, or
   below-right beyond a thin rim hug. Enforced three ways in the shader:
   an angular gate on the radial rays, a position-based *behind-logo darkness
   mask* applied to rays, shafts, fog, halo and plasma, and an asymmetric aura
   (right side ≈ 12%). There is **no rightward ray axis**.

2. **The logo interior is opaque shader-computed glass — with a real double border.**
   Plates and cut triangles are computed per-pixel in GLSL from logo UV: one
   continuous mid-blue glass gradient lit by a single gaussian light field
   (inlet glow left-mid, soft bottom edge, faint bottom-right corner; darkest
   top-right). The double border is REAL GEOMETRY in
   `topdata-logo-square-with-border.svg` (outer line 0–0.05, gap 0.05–0.10,
   inner line 0.10–0.15 of the texture, ink full-bleed to the texture edge —
   `sdOut = max(|luv−0.5|) − 0.5`). In the reference the gap ring GLOWS medium
   blue (bloom bleeding in from both lines, ≈ (6,131,215)) — do not blacken
   it: the shader groove band only mildly darkens the plate in the gap
   (×0.35 amplitude) and a soft-texture bleed term (`sC × grooveBand`) adds
   the luminous ring. (The old `topdata-logo-square.svg` has a ~9%
   transparent margin and filled-solid corner masses, so its border merges
   at corners — that was the "missing border" bug; faking a groove through
   its ink was a workaround, now superseded by the real geometry.)
   No translucent overlays, no see-through polygons — beams behind the logo
   must never ghost through the plates or stripe across the neon lines.
   (Earlier versions leaked ~14% of behind-light through a semi-transparent
   backing plate and produced exactly those ghost shards.)

3. **No posterized 3-colour logo; no banding.**
   The SVG is binary ink — all shading must come from continuous shader fields:
   *one* ink ramp (deep blue → saturated cyan) along a stroke-width-aware edge
   proximity (minimum soft-alpha over ±0.045/±0.09 UV taps, so thin strokes are
   uniformly hot and only thick junctions stay deep), *one* shared light field
   for ink and plate, single capped gain (lines must not clip to white; keep
   the ramp's red channel near zero — bright end R≈0.012 — so lines stay
   saturated cyan like the reference (≤7, ~195, ~242); red >20 reads as
   white clipping), and
   hotspots masked to ink proximity. Forbidden: threshold bands, clamped
   (plateau) gradients, stacked gains — together they produced flat
   white/dark-navy/light-blue colour zones, one per plate.

4. **Motion is layered counter-flow, never rigid rotation.**
   The ray/shaft geometry is fixed; only textures move, each layer in its own
   direction at its own speed (see layer table). Forbidden: rotating the polar
   pattern around the logo centre (reads as a spinning fan and sweeps a bright
   spoke through vertical), ultra-thin laser streaks, detached flare dots
   floating off the frame, and hard rectangular rim outlines.

5. **Fog/solar-wind feel is a feature — keep it.**
   Broad soft fog + fine plasma drifting against each other at different rates
   is the "solar wind" atmosphere of the reference. It must stay subtle enough
   that the shaft shapes remain readable.

6. **Mouse interaction stays "very very decent".**
   A true 3D perspective tilt of the plate (yaw/pitch/roll, a few degrees,
   heavily damped), never a 2D pan/shift. The idle sway is a bounded
   oscillation, not a continuous turn.

7. **Measured geometry.**
   Logo size/position were measured against the reference in pixel space
   (bright-pixel bounding box): plate half-size 0.575 (x) × 0.639 (y) world
   units, centre at 64% of viewport width. (0.575 = the old 0.71 × 0.81,
   compensating for the old texture's margin; the y-stretch ×1.117 matches
   the reference ink height, 0.747 ue vs 0.669 ue in-render — width already
   matched.) On narrow/portrait viewports the plate shrinks (`uScale`) and
   *all* offsets (hotspots, beam origins, behind-mask ranges) must scale
   with it.

## Motion layers

| Layer | Content | Motion |
|---|---|---|
| L1 | Broad fog/haze | Slow texture rotation about a far up-left pivot (`+0.030·t`) + linear drift down-right |
| L2a | Broad radial streaks | Stream radially **outward** |
| L2b | Fine radial streaks | Counter-stream radially **inward** (opposite flow, different scale) |
| L2c | Fine comb | Fast outward radial flow |
| L3 | Plasma shimmer | **Counter-rotates** vs. L1 (`−0.021·t`, far down-right pivot) + counter-drift, domain-warped |
| L4 | Beam smoke | Flows along each fixed shaft direction; shafts themselves never swing |
| L5 | Plasma overlay on the logo | Domain-warped fbm in logo-UV space, streams leftward out of the inlet, strongest at the left, masked to the plate interior with an edge fade (no hard boundary); sticks to the plate during 3D tilt |
| — | Light sheets | Slow thickness/brightness breathing, slight vertical drift |

The `motion` slider (default 2.0×) scales shader time; `?t=<seconds>` freezes it for deterministic stills.

## Colour & environment presets

Base artwork is steel blue. Recoloring is a proper HSV hue shift + saturation
scale in GLSL, so beams, glow and logo all follow. Presets come from the
t2-app design tokens (`--td-color-navbar-*` per `data-env` in
`/topdata/t2-app/…/tokens.css`):

| Preset | Token colours | Hue shift | Saturation |
|---|---|---|---|
| prod (default) | steel blue `#233140` / `#4A7491` | 0° | 1.12 |
| staging | amber `#7A5200` / `#FFBF00` | −168° | 1.05 |
| dev | teal `#00494A` / `#008080` | −34° | 0.95 |

Select via panel buttons or `?env=prod|staging|dev` (explicit `?hue=`/`?sat=` win).

## Parameter panel & URL controls

Bottom-right glass panel (`H` toggles, peek button hides while held, `?ui=0`
hides entirely). Sliders: hue −180…180°, saturate, contrast, rays, glow,
vignette, motion (defaults 0° / 1.12 / 1.22 / 1.15 / 1.0 / 0.62 / 2.0).
Footer buttons: **random** (every param randomized inside tasteful ranges —
full hue spin, sane contrast/vignette/motion), reset, peek.
Persisted to `localStorage` key `t2.params.v2`. Test hooks: `?mx=&my=` pointer
pose, `?t=` frozen time, `?rand=1` randomize on load, per-param overrides
(`?hue=-168&con=1.3&speed=2.5`).

## Acceptance checklist

- [ ] Side-by-side vs. reference: logo size/position, dark navy floor, soft
      leftward shafts, dark top-right/bottom-right corners, double frame with
      luminous gap ring, gradient mid-blue interior plates.
- [ ] Behind-logo regions (right of plate, both right corners) sample near-black.
- [ ] No backward rays, no vertical centre line, no laser streaks, no detached
      flare dot, no ghost polygons/banding inside the logo (check at 200% crop).
- [ ] Logo reads as ONE continuously lit object: saturated cyan lines (no white
      clipping, red channel stays low), mid-blue gradient plates, luminous
      gap ring visible all around including corners (the gap glows medium
      blue in the reference — not a black trench); no flat per-plate zones.
- [ ] Random button randomizes all sliders (and `?rand=1` does the same on load).
- [ ] Animation: stills at t=2/8/20 — shaft *positions* identical, textures
      visibly streaming in different directions; no rigid rotation.
- [ ] Mouse tilt visibly parallaxes the plate (few degrees), no 2D slide.
- [ ] All three env presets correct; portrait + ultrawide clean; no console errors.

## Implementation notes / gotchas

- Single fragment shader in `index.html`: radial-blur god rays + five explicit
  `beam()` shaft cones (thin horizontal streak, top wedge, bottom-left wedge,
  two side fans), behind-mask, fog/plasma layers, shader plate + smooth glow
  zoning, HSV grade, S-curve contrast, vignette, grain.
- Logo placement is a true 3D square billboard projected per frame;
  `solveHomography()` maps the quad to logo UV (perspective-correct aura/plates).
- Logo mask source is `/topdata/topdata-assets/src/logo/topdata-logo-square-with-border.svg`
  (archived in `in/`), embedded verbatim; rasterized square 1536×1536. Its ink
  fills the whole texture, so `sdOut` uses edge 0.5 (not the old 0.408).
  Plate-relative shader offsets (hotspots, beam origins, behind-mask ranges)
  are scaled to the current plate half-size (0.288 x / 0.320 y at `uScale`=1);
  rescale them if `sx`/`sy` change.
- GLSL pitfalls already hit: reversed-edge `smoothstep(a,b,x)` with `a>b` is
  undefined — always write `1.0 - smoothstep(b,a,x)`. Backticks inside the
  `FRAG` template literal break the script — keep comments there backtick-free.
- Headless verification (system Chromium + swiftshader):
  `--screenshot=… --virtual-time-budget=9000 "file://…/index.html?ui=0&t=8&env=dev"`.
  Compare in height-unit coordinates, not stretched side-by-side fractions —
  the reference JPG is 2235×1440, viewports are usually 16:9.
