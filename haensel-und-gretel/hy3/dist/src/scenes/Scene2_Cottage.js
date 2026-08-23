// ── Kapitel 2: Das Knusperhäuschen ── click the house to break off a candy crumb.
// Classic script: globals THREE, gsap, SceneBase, flatMat, CottageScene.
class CottageScene extends SceneBase {
  constructor(origin) {
    super("cottage", origin);
    this.crumbs = [];
    this.crumbGeo = new THREE.DodecahedronGeometry(0.18, 0);
    this.build();
    this.addChildren();
    this.cameraPos.set(origin.x, 5.5, 15);
    this.target.set(origin.x, 2.2, 0);
  }

  build() {
    const g = this.group;

    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(11, 12, 2, 9),
      flatMat(0x3a3326, { roughness: 1 })
    );
    ground.position.y = -1;
    g.add(ground);

    this.house = new THREE.Group();

    const wallMat = flatMat(0x8a5a32, { roughness: 0.95 });
    const walls = new THREE.Mesh(new THREE.BoxGeometry(5, 4, 4.5), wallMat);
    walls.position.y = 2;
    this.registerInteractable(walls, { type: "house" });
    this.house.add(walls);

    const roofMat = flatMat(0xd06a86, { roughness: 0.7 });
    const roof = new THREE.Mesh(new THREE.ConeGeometry(4.2, 2.6, 4), roofMat);
    roof.position.y = 5.3;
    roof.rotation.y = Math.PI / 4;
    this.registerInteractable(roof, { type: "house" });
    this.house.add(roof);

    const icing = flatMat(0xf3ead2, { roughness: 0.5 });
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2, 0.3), icing);
    door.position.set(0, 1.1, 2.3);
    this.registerInteractable(door, { type: "house" });
    this.house.add(door);

    const winGeo = new THREE.BoxGeometry(0.8, 0.8, 0.3);
    [-1.6, 1.6].forEach((x) => {
      const w = new THREE.Mesh(winGeo, icing);
      w.position.set(x, 2.6, 2.3);
      this.registerInteractable(w, { type: "house" });
      this.house.add(w);
    });

    const candyColors = [0xff5d73, 0x5de0c0, 0xffd166, 0x9b8cff];
    let ci = 0;
    for (let bx = -2; bx <= 2; bx++) {
      for (let bz = -2; bz <= 2; bz += 4) {
        const c = new THREE.Mesh(
          new THREE.SphereGeometry(0.28, 6, 5),
          flatMat(candyColors[ci++ % candyColors.length], { roughness: 0.4 })
        );
        c.position.set(bx * 0.9, 0.5 + (Math.abs(bx) % 2) * 0.4, bz + (bz < 0 ? -2.25 : 2.25));
        this.registerInteractable(c, { type: "house" });
        this.house.add(c);
      }
    }

    this.house.position.set(0, 0, 0);
    g.add(this.house);
  }

  addChildren() {
    const g = this.group;
    const hansel = new Human({ clothes: 0x3a6ea5, hair: 0x2a1c10, scale: 0.95 });
    const gretel = new Human({ clothes: 0xd86a8f, hair: 0x4a2a1a, scale: 0.9 });
    hansel.group.position.set(-1.6, 0, 3.2);
    gretel.group.position.set(1.5, 0, 3.5);
    gretel.group.rotation.y = -0.3;
    this.kids = [hansel, gretel];
    g.add(hansel.group, gretel.group);
  }

  spawnCrumbs(localPoint) {
    const colors = [0xf3ead2, 0xd06a86, 0xffd166, 0x8a5a32];
    const n = 14;
    for (let i = 0; i < n; i++) {
      const mat = flatMat(colors[i % colors.length], { roughness: 0.6 });
      const crumb = new THREE.Mesh(this.crumbGeo, mat);
      crumb.position.copy(localPoint);
      const dir = new THREE.Vector3(
        (Math.random() - 0.5) * 2,
        Math.random() * 1.4 + 0.4,
        (Math.random() - 0.5) * 2
      ).normalize();
      const speed = 3 + Math.random() * 4;
      crumb.userData.vel = dir.multiplyScalar(speed);
      crumb.userData.life = 1.0;
      crumb.userData.spin = new THREE.Vector3(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      );
      this.group.add(crumb);
      this.crumbs.push(crumb);
    }
  }

  update(dt) {
    this.t += dt;
    for (const k of this.kids) k.update(dt, this.t);
    this.house.rotation.y = Math.sin(this.t * 0.2) * 0.04;
    for (let i = this.crumbs.length - 1; i >= 0; i--) {
      const c = this.crumbs[i];
      c.userData.vel.y -= 9.8 * dt;
      c.position.addScaledVector(c.userData.vel, dt);
      c.rotation.x += c.userData.spin.x * dt;
      c.rotation.y += c.userData.spin.y * dt;
      c.userData.life -= dt * 0.9;
      c.scale.setScalar(Math.max(0.001, c.userData.life));
      if (c.userData.life <= 0 || c.position.y < -1.5) {
        this.group.remove(c);
        this.crumbs.splice(i, 1);
      }
    }
  }

  onInteract(intersections) {
    const hit = intersections.find((s) => s.object.userData.type === "house");
    if (!hit) return false;

    const local = this.group.worldToLocal(hit.point.clone());
    this.spawnCrumbs(local);

    gsap.fromTo(
      this.house.scale,
      { x: 1, y: 1, z: 1 },
      { x: 0.97, y: 0.97, z: 0.97, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out" }
    );
    return true;
  }
}
