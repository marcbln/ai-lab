---

### 🎨 VISUAL STYLE & GPU OPTIMIZATION (Low Hardware Overhead)
- **Aesthetic:** Stylized Dark Fairytale / Low-Poly Diorama (Tim Burton meets *Monument Valley*).
- **GPU Rules:** 
  - Do NOT use expensive raymarching or heavy post-processing passes.
  - Use `MeshStandardMaterial` or `MeshLambertMaterial` with `flatShading: true`.
  - Use Three.js native `scene.fog` for atmospheric depth.
  - Build all geometry **procedurally** with Three.js primitives (Cylinder, Box, Cone, Dodecahedron, Extrude) so zero external 3D asset downloads are required.

---

### 🕹️ INTERACTION & STORY NAVIGATION
1. **Chapter Navigation UI:**
   - Elegant storybook overlay with Chapter Title, excerpt in German (with English subtext), and "Next Chapter" / "Previous Chapter" buttons.
   - Keyboard arrows (`Left` / `Right`) trigger smooth cinematic camera pans to the next diorama scene.
2. **Interactive Scene Elements (Raycasting):**
   - **Scene 1:** Clicking the pebbles causes them to pulse with light.
   - **Scene 2:** Clicking the candy house breaks off a piece with a low-poly crumb particle burst.
   - **Scene 3:** Clicking the oven door opens it, revealing a bright fiery particle burst.
   - **Scene 4:** Clicking the lake creates low-poly water ripple rings.
3. **Mouse Parallax:** Gentle camera orbit/sway following mouse movement in every scene.

---

### 📦 IMPLEMENTATION STEPS
1. Generate `package.json` (with Three.js, GSAP for camera animations, and Vite).
2. Generate `index.html` and `src/styles/main.css` with a fairytale storybook aesthetic (antique fonts, gold accents, smooth fade overlays).
3. Implement all scene modules with full, working procedural geometry code (no placeholders or missing functions).
4. Implement `CameraController.js` using GSAP or lerping to glide between dioramas.
5. Provide clear instructions to install dependencies (`npm install`) and run the local server (`npm run dev`).
