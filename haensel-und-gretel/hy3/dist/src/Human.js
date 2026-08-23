// ── Articulated low-poly human figure (Hänsel & Gretel) ──
// Classic script: relies on globals THREE and flatMat. Defines global `Human`.
// The figure is built facing +Z; callers set group.position / rotation.y.
class Human {
  constructor(opts = {}) {
    this.skin = opts.skin != null ? opts.skin : 0xf2c9a0;
    this.clothes = opts.clothes != null ? opts.clothes : 0xcc4444;
    this.hair = opts.hair != null ? opts.hair : 0x3a2a1a;
    this.scale = opts.scale != null ? opts.scale : 1;
    this.gait = opts.gait != null ? opts.gait : 6;
    this.phaseOffset = Math.random() * Math.PI * 2;
    this.walking = false;

    this.build();
    this.group.scale.setScalar(this.scale);
  }

  build() {
    const g = new THREE.Group();
    this.group = g;

    const skinMat = flatMat(this.skin, { roughness: 0.8 });
    const clothMat = flatMat(this.clothes, { roughness: 0.9 });
    const hairMat = flatMat(this.hair, { roughness: 0.9 });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.7, 0.28), clothMat);
    torso.position.y = 1.15;
    g.add(torso);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), skinMat);
    head.position.y = 1.62;
    g.add(head);

    const hair = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.38), hairMat);
    hair.position.y = 1.78;
    g.add(hair);

    const makeLimb = (w, h, d, mat, px, py) => {
      const pivot = new THREE.Group();
      pivot.position.set(px, py, 0);
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.y = -h / 2;
      pivot.add(mesh);
      g.add(pivot);
      return pivot;
    };

    this.legL = makeLimb(0.18, 0.8, 0.18, clothMat, -0.13, 0.8);
    this.legR = makeLimb(0.18, 0.8, 0.18, clothMat, 0.13, 0.8);
    this.armL = makeLimb(0.14, 0.6, 0.14, skinMat, -0.33, 1.45);
    this.armR = makeLimb(0.14, 0.6, 0.14, skinMat, 0.33, 1.45);
  }

  // dt: frame delta, t: scene time (seconds)
  update(dt, t) {
    const s = Math.sin(t * this.gait + this.phaseOffset);
    const amp = this.walking ? 0.9 : 0.22;
    this.legL.rotation.x = s * amp;
    this.legR.rotation.x = -s * amp;
    this.armL.rotation.x = -s * (amp * 0.8);
    this.armR.rotation.x = s * (amp * 0.8);
    this.group.position.y =
      Math.abs(Math.sin(t * this.gait + this.phaseOffset)) * (this.walking ? 0.06 : 0.02);
    this.group.rotation.z = this.walking ? 0 : Math.sin(t * 1.3 + this.phaseOffset) * 0.03;
  }
}
