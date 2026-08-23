// ── Kapitel 1: Der Wald ── white pebbles that pulse with light when clicked.
// Classic script: globals THREE, gsap, SceneBase, flatMat, ForestScene.
class ForestScene extends SceneBase {
  constructor(origin) {
    super("forest", origin);
    this.pebbles = [];
    this.birds = [];
    this.squirrels = [];
    this.build();
    this.addChildren();
    this.buildAnimals();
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

  // ── Wildlife: erratic birds overhead + idle squirrels among the trees ──
  buildAnimals() {
    const g = this.group;

    const makeBird = () => {
      const grp = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 6, 5),
        flatMat(0x6b4a35, { roughness: 1 })
      );
      body.scale.set(1.4, 0.9, 0.9);
      grp.add(body);
      const beak = new THREE.Mesh(
        new THREE.ConeGeometry(0.06, 0.2, 4),
        flatMat(0xe0a23a)
      );
      beak.position.set(0.3, 0.02, 0);
      beak.rotation.z = -Math.PI / 2;
      grp.add(beak);
      const wingGeo = new THREE.ConeGeometry(0.12, 0.42, 4);
      const wingMat = flatMat(0x7d5a40, { roughness: 1 });
      const wingL = new THREE.Mesh(wingGeo, wingMat);
      wingL.position.set(0, 0.05, 0.2);
      wingL.rotation.x = Math.PI / 2;
      const wingR = new THREE.Mesh(wingGeo, wingMat);
      wingR.position.set(0, 0.05, -0.2);
      wingR.rotation.x = -Math.PI / 2;
      grp.add(wingL, wingR);
      grp.userData.wings = [wingL, wingR];
      return grp;
    };

    const birdCount = 4 + Math.floor(Math.random() * 3); // 4–6
    for (let i = 0; i < birdCount; i++) {
      const grp = makeBird();
      const b = {
        g: grp,
        radius: 4 + Math.random() * 5,
        height: 5 + Math.random() * 5,
        speed: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        bob: 0.4 + Math.random() * 0.6,
      };
      g.add(grp);
      this.birds.push(b);
    }

    const makeSquirrel = () => {
      const grp = new THREE.Group();
      const fur = flatMat(0x8a5a32, { roughness: 1 });
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 7, 6),
        fur
      );
      body.scale.set(1, 0.9, 1.3);
      body.position.y = 0.25;
      grp.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 7, 6), fur);
      head.position.set(0, 0.46, 0.22);
      grp.add(head);
      const earGeo = new THREE.ConeGeometry(0.06, 0.12, 4);
      const earL = new THREE.Mesh(earGeo, fur);
      earL.position.set(-0.07, 0.6, 0.22);
      const earR = new THREE.Mesh(earGeo, fur);
      earR.position.set(0.07, 0.6, 0.22);
      grp.add(earL, earR);
      const tail = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 7, 6),
        fur
      );
      tail.scale.set(0.7, 1.5, 0.7);
      tail.position.set(0, 0.45, -0.32);
      grp.add(tail);
      grp.userData.tail = tail;
      return grp;
    };

    const squirrelCount = 3 + Math.floor(Math.random() * 3); // 3–5
    for (let i = 0; i < squirrelCount; i++) {
      const grp = makeSquirrel();
      const ang = Math.random() * Math.PI * 2;
      const rad = 3 + Math.random() * 6;
      grp.position.set(Math.cos(ang) * rad, 0, Math.sin(ang) * rad);
      grp.scale.setScalar(0.9 + Math.random() * 0.4);
      grp.rotation.y = Math.random() * Math.PI * 2;
      const s = {
        g: grp,
        lookPhase: Math.random() * Math.PI * 2,
        hopPhase: Math.random() * Math.PI * 2,
        baseY: 0,
      };
      g.add(grp);
      this.squirrels.push(s);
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
    for (const b of this.birds) {
      const a = this.t * b.speed + b.phase;
      b.g.position.set(
        Math.cos(a) * b.radius,
        b.height + Math.sin(this.t * 2 + b.phase) * b.bob,
        Math.sin(a) * b.radius
      );
      b.g.rotation.y = -(a + Math.PI / 2);
      const flap = Math.sin(this.t * 14 + b.phase) * 0.5;
      b.g.userData.wings[0].rotation.x = Math.PI / 2 + flap;
      b.g.userData.wings[1].rotation.x = -Math.PI / 2 - flap;
    }
    for (const s of this.squirrels) {
      const grp = s.g;
      grp.rotation.y = Math.sin(this.t * 0.6 + s.lookPhase) * 0.8;
      const hop = Math.max(0, Math.sin(this.t * 1.5 + s.hopPhase));
      grp.position.y = s.baseY + hop * 0.12;
      const twitch = Math.sin(this.t * 3 + s.hopPhase) * 0.25;
      grp.userData.tail.rotation.x = twitch;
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
