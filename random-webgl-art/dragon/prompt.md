Act as an expert 3D creative developer specializing in highly-optimized, low-poly aesthetics (similar to games like *The Pathless* or *Superflight*).

Create a complete, interactive, self-contained 3D experience in a single `.html` file featuring a mythical celestial dragon / wyrm flying through an infinite, surreal alien canyon.

### ⚠️ HARDWARE & PERFORMANCE CONSTRAINTS (Low GPU Overhead)
My graphics card has limited power, so follow these optimization rules:
1. **NO heavy fragment shaders, NO raymarching, and NO multi-pass post-processing (no heavy bloom/blur passes).**
2. Use **Three.js (r128 via CDN)** with standard, fast-rendering materials (`MeshLambertMaterial` or `MeshPhongMaterial` with `flatShading: true`).
3. Rely on **low-poly geometry, clever vertex animation, and atmospheric fog** to create a stunning look at 60 FPS on integrated/budget GPUs.

---

### 🎨 Creative & Scene Elements
1. **The Dragon / Sky-Beast:**
   - Procedurally build a stylized, low-poly winged dragon or celestial serpent (segmented spine that undulates with sine waves, articulated wings that flap smoothly, glowing horns/eyes).
   - The body should realistically bank, pitch, and yaw according to flight movement.

2. **The Procedural Canyon:**
   - An infinite, winding canyon made of towering, low-poly crystalline pillars, floating archways, and sharp rock cliffs that stream past to simulate high-speed flight.
   - Use dynamic scene recycling (repositioning geometry chunks as they pass behind the camera) to keep polygon counts low and fixed.

3. **Surreal Atmosphere & Lighting:**
   - An alien color palette: e.g., deep twilight indigo, glowing neon-cyan canyon mist, and warm fiery accents on the dragon.
   - Use lightweight Three.js exponential fog (`scene.fog`) to blend the horizon seamlessly and hide draw distance.
   - Add simple particle motes (`THREE.Points`) drifting through the canyon (embers, glowing spores).

---

### 🕹️ Interactivity
- **Mouse / Touch Control:** Dragon smoothly follows pointer position (fly left/right/up/down) with realistic banking tilt and camera lag/lerping.
- **Click / Tap:** Temporarily triggers a "Speed Dash" (dragon tucks wings, wind streaks spawn, camera FOV pulls back slightly).
- **Spacebar (Optional):** Emits a burst of low-poly energy breath / fire particles from its mouth.

---

### 📦 Output Requirements
- A single, fully complete `.html` file (HTML, CSS, JS inline).
- Zero external assets (models/textures) — all geometry and colors must be generated in code.
- Must be responsive to window resizing.
- Provide clean, runnable code without any placeholders or truncated sections.

