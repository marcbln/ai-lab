// Entry point. Classic script: relies on globals THREE, gsap, CameraController,
// StoryUI, ForestScene, CottageScene, OvenScene, LakeScene (loaded before this).
(function () {
  const canvas = document.getElementById("scene");
  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0a0c);
  scene.fog = new THREE.Fog(0x0b0a0c, 18, 70);

  const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.1,
    200
  );

  const hemi = new THREE.HemisphereLight(0x8899bb, 0x2a1f1a, 0.7);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffe6c0, 1.1);
  key.position.set(8, 14, 10);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x6a7cff, 0.35);
  fill.position.set(-10, 6, -8);
  scene.add(fill);

  const SPACING = 36;
  const origins = [0, 1, 2, 3].map((i) => new THREE.Vector3(i * SPACING, 0, 0));
  const scenes = [
    new ForestScene(origins[0]),
    new CottageScene(origins[1]),
    new OvenScene(origins[2]),
    new LakeScene(origins[3]),
  ];
  scenes.forEach((s) => scene.add(s.group));

  const camCtl = new CameraController(camera);
  let current = 0;
  camCtl.setImmediate(scenes[0].cameraPos, scenes[0].target);

  const audio = new AudioManager();
  // Start the (blocked-until-gesture) audio context on the first user action.
  const kickAudio = () => {
    audio.start();
    audio.setChapter(current);
  };
  window.addEventListener("pointerdown", kickAudio, { once: true });
  window.addEventListener("keydown", kickAudio, { once: true });

  const soundBtn = document.getElementById("sound-btn");
  soundBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    kickAudio();
    const muted = audio.toggleMute();
    soundBtn.classList.toggle("muted", muted);
    soundBtn.setAttribute("aria-pressed", String(muted));
  });

  const ui = new StoryUI(
    () => {
      audio.click();
      goTo(current - 1);
    },
    () => {
      audio.click();
      goTo(current + 1);
    }
  );

  function goTo(i) {
    i = Math.max(0, Math.min(scenes.length - 1, i));
    if (i === current) return;
    current = i;
    const s = scenes[current];
    camCtl.glideTo(s.cameraPos, s.target);
    ui.setIndex(current);
    audio.setChapter(current);
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerInside = false;

  function getIntersections() {
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObjects(scenes[current].interactables, false);
  }

  canvas.addEventListener("pointermove", (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = -((e.clientY / window.innerHeight) * 2 - 1);
    pointer.set(nx, ny);
    camCtl.setMouse(nx, ny);
    pointerInside = true;
    const hits = getIntersections();
    canvas.classList.toggle("interactive", hits.length > 0);
  });

  canvas.addEventListener("pointerleave", () => {
    pointerInside = false;
    camCtl.setMouse(0, 0);
  });

  canvas.addEventListener("click", () => {
    if (!pointerInside) return;
    const hits = getIntersections();
    if (hits.length === 0) return;
    scenes[current].onInteract(hits);
    audio.chime();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") goTo(current + 1);
    else if (e.key === "ArrowLeft") goTo(current - 1);
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    camCtl.update(dt);
    for (let i = 0; i < scenes.length; i++) scenes[i].update(dt);
    renderer.render(scene, camera);
  }
  animate();

  requestAnimationFrame(() => {
    const loader = document.getElementById("loader");
    loader.classList.add("hidden");
    setTimeout(() => loader.remove(), 1100);
  });

  window.__diorama = { scene: scene, camera: camera, scenes: scenes, goTo: goTo };
})();
