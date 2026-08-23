// ── Kapitel 3: Der Ofen ── click the oven door to open it; a fiery burst escapes.
// Classic script: globals THREE, gsap, SceneBase, flatMat, OvenScene.
class OvenScene extends SceneBase {
  constructor(origin) {
    super("oven", origin);
    this.sparks = [];
    this.sparkGeo = new THREE.TetrahedronGeometry(0.16, 0);
    this.open = false;
    this.build();
    this.addChildren();
    this.cameraPos.set(origin.x, 4.5, 14);
    this.target.set(origin.x, 2, 0);
  }

  build() {
    const g = this.group;

    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(11, 12, 2, 9),
      flatMat(0x241c18, { roughness: 1 })
    );
    ground.position.y = -1;
    g.add(ground);

    const stone = flatMat(0x5b5247, { roughness: 1 });
    this.body = new THREE.Mesh(new THREE.BoxGeometry(6, 5, 4.5), stone);
    this.body.position.y = 2.5;
    g.add(this.body);

    const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1, 3, 7), stone);
    chimney.position.set(2, 6, -1);
    g.add(chimney);

    const mouth = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 2.8, 0.6),
      flatMat(0x0a0604, { roughness: 1 })
    );
    mouth.position.set(0, 2.6, 2.25);
    g.add(mouth);

    this.fireLight = new THREE.PointLight(0xff6a1a, 0.0, 12, 2);
    this.fireLight.position.set(0, 2.6, 1.6);
    g.add(this.fireLight);

    this.coals = new THREE.Mesh(
      new THREE.BoxGeometry(3, 0.5, 1.2),
      flatMat(0x000000, { emissive: 0xff5a10, emissiveIntensity: 0.0 })
    );
    this.coals.position.set(0, 1.5, 1.3);
    g.add(this.coals);

    this.doorPivot = new THREE.Group();
    this.doorPivot.position.set(-1.6, 2.6, 2.2);
    const doorMat = flatMat(0x6f655a, { roughness: 0.9, metalness: 0.1 });
    const door = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.8, 0.35), doorMat);
    door.position.set(1.6, 0, 0);
    const handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.07, 6, 10),
      flatMat(0x2b2622, { metalness: 0.6, roughness: 0.5 })
    );
    handle.position.set(2.8, 0, 0.25);
    this.doorPivot.add(door);
    this.doorPivot.add(handle);
    this.registerInteractable(door, { type: "ovenDoor" });
    this.registerInteractable(handle, { type: "ovenDoor" });
    g.add(this.doorPivot);
  }

  addChildren() {
    const g = this.group;
    const hansel = new Human({ clothes: 0x3a6ea5, hair: 0x2a1c10, scale: 0.95 });
    const gretel = new Human({ clothes: 0xd86a8f, hair: 0x4a2a1a, scale: 0.9 });
    hansel.group.position.set(-1.5, 0, 3.4);
    gretel.group.position.set(1.4, 0, 3.7);
    gretel.group.rotation.y = 0.25;
    this.kids = [hansel, gretel];
    g.add(hansel.group, gretel.group);
  }

  emitSparks() {
    const n = 22;
    for (let i = 0; i < n; i++) {
      const mat = flatMat(0xff7a1a, { emissive: 0xffae33, emissiveIntensity: 2, roughness: 0.5 });
      const s = new THREE.Mesh(this.sparkGeo, mat);
      s.position.set(
        (Math.random() - 0.5) * 2,
        2.6 + Math.random() * 0.5,
        2.6 + Math.random() * 0.4
      );
      const dir = new THREE.Vector3(
        (Math.random() - 0.5) * 1.2,
        Math.random() * 1.6 + 0.6,
        1 + Math.random()
      ).normalize();
      s.userData.vel = dir.multiplyScalar(2 + Math.random() * 3);
      s.userData.life = 1.0;
      this.group.add(s);
      this.sparks.push(s);
    }
  }

  update(dt) {
    this.t += dt;
    for (const k of this.kids) k.update(dt, this.t);
    const flicker = this.open ? 0.7 + Math.sin(this.t * 18) * 0.3 + Math.random() * 0.2 : 0;
    this.coals.material.emissiveIntensity = this.open ? flicker * 2 : 0;
    this.fireLight.intensity = this.open ? flicker * 4 : 0;

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.userData.vel.y -= 4 * dt;
      s.position.addScaledVector(s.userData.vel, dt);
      s.userData.life -= dt * 1.1;
      s.material.emissiveIntensity = Math.max(0, s.userData.life * 2);
      s.scale.setScalar(Math.max(0.001, s.userData.life));
      if (s.userData.life <= 0) {
        this.group.remove(s);
        this.sparks.splice(i, 1);
      }
    }
  }

  onInteract(intersections) {
    const hit = intersections.find((s) => s.object.userData.type === "ovenDoor");
    if (!hit) return false;
    this.open = !this.open;
    const targetRot = this.open ? -Math.PI * 0.62 : 0;
    gsap.to(this.doorPivot.rotation, {
      z: targetRot,
      duration: 0.9,
      ease: "power3.inOut",
      onStart: () => {
        if (this.open) this.emitSparks();
      },
    });
    if (this.open) {
      gsap.delayedCall(0.4, () => this.emitSparks());
    }
    return true;
  }
}
