Here is a master prompt designed to push an AI agent into the mindset of a high-end creative technologist and shader artist.

***

### 📋 Copy & Paste This Prompt to the AI Agent:

```markdown
Act as a world-class creative technologist, generative artist, and GLSL shader master (similar to artists on Shadertoy or the DemoScene). 

Your task is to conceptualize and write a COMPLETE, stunning, interactive WebGL artwork contained entirely within a single `.html` file.

### 🎨 Creative Direction & Aesthetic
Be bold, original, and deeply creative. Do not make a basic rotating cube or standard particle sphere. Choose ONE of the following artistic directions (or fuse them):
1. **Cosmic / Gravitational:** Raymarched black holes, dynamic accretion disks, gravitational lensing, or interactive nebulae.
2. **Bioluminescent & Organic:** Neural pathways, deep-sea organisms, dynamic slime mold, or morphing liquid crystal structures.
3. **Hyper-Geometric / Abstract:** Non-Euclidean geometries, raymarched 4D fractals (Mandelbulb/Menger), or kinetic glass sculptures with chromatic dispersion.
4. **Fluid / Kinetic Dynamic:** Viscous fluid simulations with dynamic light caustics and particle trails.

### ⚙️ Technical Requirements
1. **Single File:** Provide the complete code inside a single `index.html` file (HTML, CSS, JavaScript, and shaders all inline).
2. **Library Choice:** You may use **pure WebGL (GLSL on a full-screen quad)** or load **Three.js (r128 via CDN)** if 3D scene-graph/post-processing is needed.
3. **No External Assets:** All textures, noise (Perlin/Simplex/Worley), and materials must be procedurally generated in code/shaders.
4. **Performance & Responsiveness:**
   - Fullscreen viewport (`100vw`, `100vh`) with zero scrollbars.
   - Handle window resize smoothly, including proper `devicePixelRatio` scaling.
   - Target smooth 60 FPS performance on modern hardware.

### 🖐️ Interactivity & Polish
- **Mouse / Touch Interaction:** Smoothly tracked pointer coordinates affecting the physics, camera orbit, lighting, or distortion field using lerped (damped) values for a fluid feel.
- **Click / Tap Effects:** Spawns ripples, shifts color palettes, triggers shockwaves, or alters geometry modes.
- **Visual Polish:** Incorporate rich color harmonies, depth, bloom/glow aesthetics, chromatic aberration, or subtle film grain.
- **Subtle UI (Optional):** If needed, include a minimal, elegant overlay (e.g., artistic title + "Move / Click to interact") that fades out after a few seconds.

### 📦 Output Format
Output ONLY valid, complete, and un-truncated HTML code ready to be saved and run immediately in any modern browser. Do not leave placeholders, TODOs, or comments like "// write shader here".
```

---

### 💡 Pro-Tips for best results:
* If you want a **specific tech stack**, append: `"Use pure WebGL with raymarching fragment shaders"` (for mind-bending math visuals) OR `"Use Three.js with a post-processing bloom pass"` (for lush, glowing particle scenes).
* If you have a **specific color palette** in mind, add: `"Use an aesthetic based on deep obsidian, iridescent cyan, and warm amber highlights."`

