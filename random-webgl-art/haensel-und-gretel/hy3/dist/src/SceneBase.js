// Shared flat-shaded material factory (low-poly look, cheap GPU cost).
// Classic script: defines globals THREE (from CDN), flatMat, SceneBase.
function flatMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color: color,
    flatShading: true,
    roughness: opts.roughness != null ? opts.roughness : 0.9,
    metalness: opts.metalness != null ? opts.metalness : 0.0,
    emissive: opts.emissive != null ? opts.emissive : 0x000000,
    emissiveIntensity: opts.emissiveIntensity != null ? opts.emissiveIntensity : 1,
    transparent: opts.transparent != null ? opts.transparent : false,
    opacity: opts.opacity != null ? opts.opacity : 1,
  });
}

class SceneBase {
  constructor(name, origin) {
    origin = origin || new THREE.Vector3(0, 0, 0);
    this.name = name;
    this.group = new THREE.Group();
    this.group.position.copy(origin);
    this.interactables = [];
    this.cameraPos = new THREE.Vector3();
    this.target = new THREE.Vector3();
    this.t = 0;
  }

  // Register a mesh as clickable; store metadata on userData.
  registerInteractable(mesh, meta) {
    meta = meta || {};
    mesh.userData.interactive = true;
    Object.assign(mesh.userData, meta);
    this.interactables.push(mesh);
    return mesh;
  }

  // Called every frame. Override in subclass.
  update(dt) {
    this.t += dt;
  }

  // Called on click with the list of intersected interactable meshes (closest first).
  // Override in subclass. Return true if something was interacted with.
  onInteract(intersections) {
    return false;
  }
}
