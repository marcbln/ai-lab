// Camera controller: GSAP glides between scenes + eased mouse parallax.
// Classic script: uses global THREE and gsap.
class CameraController {
  constructor(camera) {
    this.camera = camera;
    this.basePos = new THREE.Vector3();
    this.baseTarget = new THREE.Vector3();
    this.parallax = new THREE.Vector2(0, 0);
    this.parallaxTarget = new THREE.Vector2(0, 0);
    this.amplitude = 1.4;
    this._tmpTarget = new THREE.Vector3();
  }

  // Set the resting position for a scene without animation (used at init).
  setImmediate(pos, target) {
    this.basePos.copy(pos);
    this.baseTarget.copy(target);
    this.camera.position.copy(pos);
    this.camera.lookAt(target);
  }

  // Smoothly glide to a scene's camera pose.
  glideTo(pos, target, duration) {
    duration = duration != null ? duration : 1.6;
    gsap.to(this.basePos, {
      x: pos.x,
      y: pos.y,
      z: pos.z,
      duration: duration,
      ease: "power3.inOut",
      overwrite: true,
    });
    gsap.to(this.baseTarget, {
      x: target.x,
      y: target.y,
      z: target.z,
      duration: duration,
      ease: "power3.inOut",
      overwrite: true,
    });
  }

  // Mouse position in normalized [-1, 1] range.
  setMouse(nx, ny) {
    this.parallaxTarget.set(nx, ny);
  }

  update(dt) {
    this.parallax.x += (this.parallaxTarget.x - this.parallax.x) * Math.min(1, dt * 3);
    this.parallax.y += (this.parallaxTarget.y - this.parallax.y) * Math.min(1, dt * 3);

    const ox = this.parallax.x * this.amplitude;
    const oy = this.parallax.y * this.amplitude * 0.6;

    this.camera.position.set(
      this.basePos.x + ox,
      this.basePos.y + oy,
      this.basePos.z
    );
    this._tmpTarget.copy(this.baseTarget);
    this._tmpTarget.x += ox * 0.4;
    this._tmpTarget.y += oy * 0.4;
    this.camera.lookAt(this._tmpTarget);
  }
}
