// ── Kapitel 4: Der See ── click the lake to send out low-poly ripple rings.
// Classic script: globals THREE, gsap, SceneBase, flatMat, LakeScene.
class LakeScene extends SceneBase {
  constructor(origin) {
    super("lake", origin);
    this.ripples = [];
    this.ringGeo = new THREE.TorusGeometry(1, 0.08, 5, 24);
    this.build();
    this.addChildren();
    this.cameraPos.set(origin.x, 6, 15);
    this.target.set(origin.x, 1.2, 0);
  }

  build() {
    const g = this.group;

    const bank = new THREE.Mesh(
      new THREE.CylinderGeometry(12, 13, 2, 10),
      flatMat(0x2c3a24, { roughness: 1 })
    );
    bank.position.y = -1;
    g.add(bank);

    this.water = new THREE.Mesh(
      new THREE.CylinderGeometry(9, 9, 0.3, 36),
      flatMat(0x2a6c88, { roughness: 0.35, metalness: 0.1, transparent: true, opacity: 0.92 })
    );
    this.water.position.y = 0.05;
    this.registerInteractable(this.water, { type: "lake" });
    g.add(this.water);

    const reedMat = flatMat(0x4f7a3a);
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      const r = 9.6 + Math.random() * 1.2;
      const reed = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1 + Math.random(), 5), reedMat);
      reed.position.set(Math.cos(a) * r, 0.5, Math.sin(a) * r);
      g.add(reed);
    }

    this.duck = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.7, 8, 6), flatMat(0xf4f1ea, { roughness: 0.7 }));
    body.scale.set(1.4, 0.9, 0.9);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.4, 7, 6), flatMat(0xf4f1ea, { roughness: 0.7 }));
    head.position.set(0.9, 0.45, 0);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.4, 5), flatMat(0xe0a23a));
    beak.position.set(1.25, 0.42, 0);
    beak.rotation.z = -Math.PI / 2;
    this.duck.add(body, head, beak);
    this.duck.position.set(-2, 0.5, 1.5);
    g.add(this.duck);
  }

  addChildren() {
    const g = this.group;
    const hansel = new Human({ clothes: 0x3a6ea5, hair: 0x2a1c10, scale: 0.95 });
    const gretel = new Human({ clothes: 0xd86a8f, hair: 0x4a2a1a, scale: 0.9 });
    hansel.group.position.set(-3, 0, 4.2);
    gretel.group.position.set(2.6, 0, 4.4);
    gretel.group.rotation.y = -0.4;
    this.kids = [hansel, gretel];
    g.add(hansel.group, gretel.group);
  }

  spawnRipple(localPoint) {
    const ring = new THREE.Mesh(
      this.ringGeo,
      flatMat(0x9fe3ff, { emissive: 0x4fb6e0, emissiveIntensity: 1.2, transparent: true, opacity: 0.9 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(localPoint.x, 0.2, localPoint.z);
    ring.scale.setScalar(0.2);
    this.group.add(ring);
    this.ripples.push(ring);

    gsap.to(ring.scale, { x: 4, y: 4, z: 4, duration: 1.6, ease: "power2.out" });
    gsap.to(ring.material, {
      opacity: 0,
      duration: 1.6,
      ease: "power1.in",
      onComplete: () => {
        this.group.remove(ring);
        const idx = this.ripples.indexOf(ring);
        if (idx >= 0) this.ripples.splice(idx, 1);
      },
    });
  }

  update(dt) {
    this.t += dt;
    for (const k of this.kids) k.update(dt, this.t);
    const a = this.t * 0.25;
    this.duck.position.x = Math.cos(a) * 3.5 - 1;
    this.duck.position.z = Math.sin(a) * 3.5;
    this.duck.rotation.y = -(a + Math.PI / 2);
    this.duck.position.y = 0.5 + Math.sin(this.t * 2) * 0.05;

    this.water.material.emissive = new THREE.Color(0x10384a);
    this.water.material.emissiveIntensity = 0.15 + Math.sin(this.t * 1.5) * 0.05;
  }

  onInteract(intersections) {
    const hit = intersections.find((s) => s.object.userData.type === "lake");
    if (!hit) return false;
    const local = this.group.worldToLocal(hit.point.clone());
    this.spawnRipple(local);
    return true;
  }
}
