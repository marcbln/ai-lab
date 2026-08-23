// ── Kapitel 1: Der Wald ── white pebbles that pulse with light when clicked.
// Classic script: globals THREE, gsap, SceneBase, flatMat, ForestScene.
class ForestScene extends SceneBase {
  constructor(origin) {
    super("forest", origin);
    this.pebbles = [];
    this.build();
    this.addChildren();
    this.cameraPos.set(origin.x, 6, 16);
    this.target.set(origin.x, 1.5, 0);
  }

  build() {
    const g = this.group;

    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(11, 12, 2, 9),
      flatMat(0x2f3d2a, { roughness: 1 })
    );
    ground.position.y = -1;
    g.add(ground);

    const path = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.2, 18),
      flatMat(0x6b5640)
    );
    path.position.set(0, 0.05, 0);
    g.add(path);

    const trunkMat = flatMat(0x4a3526);
    const leafMats = [flatMat(0x355a33), flatMat(0x2c4a2c), flatMat(0x3f6b39)];
    const treeSpots = [
      [-7, -6], [-8, 2], [-6, 7], [6, -7], [8, -1], [7, 5], [5, 9], [-4, -9],
    ];
    for (let i = 0; i < treeSpots.length; i++) {
      const x = treeSpots[i][0];
      const z = treeSpots[i][1];
      const tree = new THREE.Group();
      const h = 2 + (i % 3) * 0.6;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.45, h, 6), trunkMat);
      trunk.position.y = h / 2;
      tree.add(trunk);
      const cone1 = new THREE.Mesh(new THREE.ConeGeometry(1.6, 2.4, 7), leafMats[i % 3]);
      cone1.position.y = h + 0.8;
      tree.add(cone1);
      const cone2 = new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.8, 7), leafMats[(i + 1) % 3]);
      cone2.position.y = h + 1.9;
      tree.add(cone2);
      tree.position.set(x, 0, z);
      tree.rotation.y = i * 1.3;
      g.add(tree);
    }

    const pebbleGeo = new THREE.DodecahedronGeometry(0.32, 0);
    const spots = [-1.2, 0.0, 1.3, 2.6, 3.9, 5.2, 6.5, 7.8];
    for (let i = 0; i < spots.length; i++) {
      const mat = flatMat(0xe9e4d0, {
        emissive: 0xfff2b0,
        emissiveIntensity: 0.15,
        roughness: 0.6,
      });
      const pebble = new THREE.Mesh(pebbleGeo, mat);
      pebble.position.set((i % 2 === 0 ? -0.5 : 0.5), 0.35 + Math.sin(i) * 0.05, spots[i] - 4);
      pebble.rotation.set(i, i * 2, i);
      pebble.userData.baseEmissive = 0.15;
      this.registerInteractable(pebble, { type: "pebble" });
      const light = new THREE.PointLight(0xffe9a8, 0, 4, 2);
      light.position.copy(pebble.position);
      light.position.y += 0.2;
      pebble.userData.light = light;
      g.add(pebble);
      g.add(light);
      this.pebbles.push(pebble);
    }
  }

  addChildren() {
    const g = this.group;
    const hansel = new Human({ clothes: 0x3a6ea5, hair: 0x2a1c10, scale: 0.95 });
    const gretel = new Human({ clothes: 0xd86a8f, hair: 0x4a2a1a, scale: 0.9 });
    this.kids = [
      { h: hansel, x: -0.35, z: -6, dir: 1 },
      { h: gretel, x: 0.35, z: -6, dir: 1 },
    ];
    for (const k of this.kids) {
      k.h.group.position.set(k.x, 0, k.z);
      g.add(k.h.group);
    }
  }

  update(dt) {
    this.t += dt;
    for (let i = 0; i < this.pebbles.length; i++) {
      const p = this.pebbles[i];
      if (p.userData.pulsing) continue;
      p.material.emissiveIntensity =
        p.userData.baseEmissive + Math.sin(this.t * 1.5 + i) * 0.06;
    }
    for (const k of this.kids) {
      k.h.walking = true;
      k.z += k.dir * 2.4 * dt;
      if (k.z > 7) { k.z = 7; k.dir = -1; }
      else if (k.z < -7) { k.z = -7; k.dir = 1; }
      k.h.group.position.set(k.x, 0, k.z);
      k.h.group.rotation.y = k.dir > 0 ? 0 : Math.PI;
      k.h.update(dt, this.t);
    }
  }

  onInteract(intersections) {
    const hit = intersections.find((s) => s.object.userData.type === "pebble");
    if (!hit) return false;
    const p = hit.object;
    if (p.userData.pulsing) return true;
    p.userData.pulsing = true;

    const light = p.userData.light;
    gsap.to(p.material, {
      emissiveIntensity: 2.6,
      duration: 0.35,
      yoyo: true,
      repeat: 1,
      ease: "sine.inOut",
      onComplete: () => {
        p.material.emissiveIntensity = p.userData.baseEmissive;
        p.userData.pulsing = false;
      },
    });
    gsap.to(light, { intensity: 3.2, duration: 0.35, yoyo: true, repeat: 1, ease: "sine.inOut" });
    gsap.to(p.scale, {
      x: 1.5, y: 1.5, z: 1.5, duration: 0.3, yoyo: true, repeat: 1, ease: "back.out(3)",
    });
    return true;
  }
}
