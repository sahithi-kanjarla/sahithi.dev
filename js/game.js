/* 3D basketball: drag up from the ball, release to shoot. Custom physics (gravity, floor, backboard, rim). */
(function () {
  const BALL_R = 0.12, RIM_R = 0.34, TUBE = 0.02, RIM_Y = 3.05, RIM_Z = -4.2;
  const BOARD_Z = RIM_Z - RIM_R - 0.07, BOARD_Y = RIM_Y + 0.3, BOARD_W = 1.8, BOARD_H = 1.05;
  const G = 9.81, PITCH = (54 * Math.PI) / 180, STEP = 1 / 240;
  const START = () => new THREE.Vector3(0, 1.3, 0.8);

  let box, renderer, scene, camera, ball, shadow, net, aim, ro, raf = 0, running = false;
  let last = 0, acc = 0, rimPts = [], drag = null;
  const S = { mode: "ready", pos: START(), vel: new THREE.Vector3(), prevY: 0, scored: false, touched: false, t: 0, resetAt: 0, pop: 1, bump: 0, score: 0, streak: 0, best: 0, shots: 0 };

  const $ = id => document.getElementById(id);
  function loadBest() { try { return +localStorage.getItem("bball-best") || 0; } catch (e) { return 0; } }
  function saveBest(v) { try { localStorage.setItem("bball-best", v); } catch (e) {} }
  function hud() {
    $("g-score") && ($("g-score").textContent = S.score);
    $("g-streak") && ($("g-streak").textContent = S.streak);
    $("g-best") && ($("g-best").textContent = S.best);
    $("g-shots") && ($("g-shots").textContent = S.shots);
  }
  function hint(t) { const h = $("g-hint"); if (h) h.textContent = t; }
  function toast(t) {
    const el = $("g-toast"); if (!el) return;
    el.textContent = t; el.classList.remove("show"); void el.offsetWidth; el.classList.add("show");
  }

  /* ---------- textures ---------- */
  function ballTexture() {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 512;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, "#d9682c"); g.addColorStop(0.5, "#ec7b36"); g.addColorStop(1, "#d9682c");
    x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 9000; i++) {
      x.fillStyle = Math.random() < 0.5 ? "rgba(90,35,10,.16)" : "rgba(255,190,130,.14)";
      x.beginPath(); x.arc(Math.random() * 1024, Math.random() * 512, 1.4, 0, 7); x.fill();
    }
    x.strokeStyle = "#2a1a10"; x.lineWidth = 7; x.lineCap = "round";
    x.beginPath(); x.moveTo(0, 256); x.lineTo(1024, 256); x.stroke();
    [0, 256, 512, 768, 1024].forEach(u => { x.beginPath(); x.moveTo(u, 0); x.lineTo(u, 512); x.stroke(); });
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
  }
  function courtTexture() {
    const W = 1024, H = 1280, s = 1024 / 12;               // x:-6..6, z:-9..6
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const x = c.getContext("2d");
    const X = m => (m + 6) * s, Z = m => (m + 9) * s;
    x.fillStyle = "#e9dcb9"; x.fillRect(0, 0, W, H);
    // wood floor inside the baseline
    x.fillStyle = "#c99a5e"; x.fillRect(X(-5.4), Z(-5.4), 10.8 * s, 11.4 * s);
    for (let i = 0; i < 36; i++) { x.fillStyle = i % 2 ? "rgba(120,70,20,.07)" : "rgba(255,230,170,.08)"; x.fillRect(X(-5.4) + i * 0.3 * s, Z(-5.4), 0.3 * s, 11.4 * s); }
    // lane
    x.fillStyle = "rgba(111,143,78,.45)"; x.fillRect(X(-2.45), Z(-5.4), 4.9 * s, 5.77 * s);
    x.strokeStyle = "#fffaf0"; x.lineWidth = 5;
    x.strokeRect(X(-2.45), Z(-5.4), 4.9 * s, 5.77 * s);
    x.beginPath(); x.arc(X(0), Z(0.37), 1.8 * s, 0, Math.PI * 2); x.stroke();
    x.strokeRect(X(-5.4), Z(-5.4), 10.8 * s, 11.4 * s);
    // three-point arc
    x.beginPath(); x.arc(X(0), Z(RIM_Z), 6.75 * s, Math.PI * 0.12, Math.PI * 0.88); x.stroke();
    const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t;
  }
  function blobTexture() {
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, "rgba(40,25,10,.55)"); g.addColorStop(1, "rgba(40,25,10,0)");
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  /* ---------- scene ---------- */
  function build() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf6ecd6);
    scene.fog = new THREE.Fog(0xf6ecd6, 11, 24);
    camera = new THREE.PerspectiveCamera(52, 1.6, 0.1, 60);
    camera.position.set(0, 1.75, 3.4); camera.lookAt(0, 1.95, -3.5);

    scene.add(new THREE.HemisphereLight(0xfff4de, 0xc9b88f, 0.8));
    const sun = new THREE.DirectionalLight(0xffe6c0, 0.5); sun.position.set(3, 8, 4); scene.add(sun);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 15), new THREE.MeshStandardMaterial({ map: courtTexture(), roughness: 0.85 }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -1.5); scene.add(floor);

    // backboard
    const board = new THREE.Mesh(new THREE.BoxGeometry(BOARD_W, BOARD_H, 0.04), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, roughness: 0.2 }));
    board.position.set(0, BOARD_Y, BOARD_Z); scene.add(board);
    const sq = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.6, 0.45, 0.045)), new THREE.LineBasicMaterial({ color: 0xe8672c }));
    sq.position.set(0, RIM_Y + 0.17, BOARD_Z + 0.002); scene.add(sq);
    const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(BOARD_W, BOARD_H, 0.045)), new THREE.LineBasicMaterial({ color: 0x4a4a40 }));
    frame.position.copy(board.position); scene.add(frame);
    const metal = new THREE.MeshStandardMaterial({ color: 0x4a4a40, roughness: 0.5, metalness: 0.4 });
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.2, 0.2), metal); pole.position.set(0, 2.1, BOARD_Z - 1.3); scene.add(pole);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 1.3), metal); arm.position.set(0, BOARD_Y + 0.3, BOARD_Z - 0.65); scene.add(arm);

    // rim + net
    const rim = new THREE.Mesh(new THREE.TorusGeometry(RIM_R, TUBE, 12, 56), new THREE.MeshStandardMaterial({ color: 0xe8672c, roughness: 0.4, metalness: 0.3 }));
    rim.rotation.x = Math.PI / 2; rim.position.set(0, RIM_Y, RIM_Z); scene.add(rim);
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.08), new THREE.MeshStandardMaterial({ color: 0xe8672c }));
    bracket.position.set(0, RIM_Y, BOARD_Z + 0.06); scene.add(bracket);
    rimPts = Array.from({ length: 40 }, (_, k) => { const a = (k / 40) * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * RIM_R, RIM_Y, RIM_Z + Math.sin(a) * RIM_R); });
    const rows = 6, cols = 16, pts = [];
    const np = (r, i) => { const f = r / rows, a = ((i + (r % 2) * 0.5) / cols) * Math.PI * 2, rad = RIM_R * (1 - 0.5 * f); return [Math.cos(a) * rad, -0.45 * f, Math.sin(a) * rad]; };
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) { pts.push(...np(r, i), ...np(r + 1, i), ...np(r, i), ...np(r + 1, i - 1 + (r % 2) * 1)); }
    const ng = new THREE.BufferGeometry(); ng.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    net = new THREE.LineSegments(ng, new THREE.LineBasicMaterial({ color: 0xfffaf0, transparent: true, opacity: 0.95 }));
    net.position.set(0, RIM_Y, RIM_Z); scene.add(net);

    // ball
    ball = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 36, 24), new THREE.MeshStandardMaterial({ map: ballTexture(), roughness: 0.75 }));
    scene.add(ball);
    shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: blobTexture(), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; scene.add(shadow);

    // aim preview
    const ag = new THREE.BufferGeometry(); ag.setAttribute("position", new THREE.BufferAttribute(new Float32Array(40 * 3), 3)); ag.setDrawRange(0, 0);
    aim = new THREE.Points(ag, new THREE.PointsMaterial({ color: 0xe8672c, size: 0.075, transparent: true, opacity: 0.9 }));
    aim.frustumCulled = false; scene.add(aim);
  }

  /* ---------- game logic ---------- */
  function launchVelocity(dx, dy) {
    const full = Math.min(320, Math.max(200, box.clientHeight * 0.4));
    const p = Math.min(1, Math.max(0, dy / full));
    const speed = 5 + p * 8;
    const yaw = Math.max(-0.35, Math.min(0.35, dx * 0.0009));
    return new THREE.Vector3(speed * Math.cos(PITCH) * Math.sin(yaw), speed * Math.sin(PITCH), -speed * Math.cos(PITCH) * Math.cos(yaw));
  }
  function updateAim(v) {
    const arr = aim.geometry.attributes.position.array, p = S.pos.clone(), vel = v.clone();
    let n = 0;
    for (let i = 0; i < 40; i++) {
      for (let k = 0; k < 4; k++) { vel.y -= G * 0.012; p.addScaledVector(vel, 0.012); }
      if (p.y < BALL_R || p.z < BOARD_Z) break;
      arr[n * 3] = p.x; arr[n * 3 + 1] = p.y; arr[n * 3 + 2] = p.z; n++;
    }
    aim.geometry.attributes.position.needsUpdate = true; aim.geometry.setDrawRange(0, n);
  }
  function resetBall() {
    S.mode = "ready"; S.pos.copy(START()); S.vel.set(0, 0, 0); S.scored = false; S.touched = false; S.pop = 0;
    ball.quaternion.identity(); aim.geometry.setDrawRange(0, 0);
    hint("Drag up from the ball and release to shoot");
  }
  function shoot(v) {
    S.mode = "flying"; S.vel.copy(v); S.t = 0; S.scored = false; S.touched = false; S.prevY = S.pos.y; S.resetAt = 0;
    S.shots++; hud(); aim.geometry.setDrawRange(0, 0); hint("Tap anywhere to reset the ball");
  }
  function endShot(made) {
    if (made) return;
    S.streak = 0; hud(); S.resetAt = S.t + 0.5;
  }

  function physics(dt) {
    const p = S.pos, v = S.vel;
    S.t += dt;
    S.prevY = p.y;
    v.y -= G * dt;
    if (S.scored && p.y < RIM_Y && p.y > RIM_Y - 0.55) { const d = Math.exp(-7 * dt); v.x *= d; v.z *= d; v.y *= Math.exp(-1.6 * dt); }
    p.addScaledVector(v, dt);

    // floor
    if (p.y < BALL_R) {
      p.y = BALL_R;
      if (v.y < 0) v.y = -v.y * 0.72;
      if (Math.abs(v.y) < 0.9) v.y = 0;
      const f = Math.exp(-1.6 * dt); v.x *= f; v.z *= f;
    }
    // backboard
    if (v.z < 0 && p.z - BALL_R < BOARD_Z + 0.02 && p.z > BOARD_Z - 0.12 && Math.abs(p.x) < BOARD_W / 2 + BALL_R && Math.abs(p.y - BOARD_Y) < BOARD_H / 2 + BALL_R) {
      p.z = BOARD_Z + 0.02 + BALL_R; v.z = -v.z * 0.55; v.x *= 0.92; S.touched = true;
    }
    // rim
    const rr = BALL_R + TUBE;
    for (let k = 0; k < rimPts.length; k++) {
      const q = rimPts[k], dx = p.x - q.x, dy = p.y - q.y, dz = p.z - q.z, d2 = dx * dx + dy * dy + dz * dz;
      if (d2 < rr * rr && d2 > 1e-8) {
        const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, nz = dz / d;
        p.set(q.x + nx * rr, q.y + ny * rr, q.z + nz * rr);
        const vn = v.x * nx + v.y * ny + v.z * nz;
        if (vn < 0) { const j = -(1 + 0.58) * vn; v.x += j * nx; v.y += j * ny; v.z += j * nz; v.multiplyScalar(0.985); S.touched = true; }
      }
    }
    // basket
    if (!S.scored && S.prevY > RIM_Y && p.y <= RIM_Y && v.y < 0 && Math.hypot(p.x, p.z - RIM_Z) < RIM_R - 0.035) {
      S.scored = true; S.bump = 1; S.score += 2; S.streak++;
      if (S.score > S.best) { S.best = S.score; saveBest(S.best); }
      hud(); toast(S.touched ? "Basket!" : "Swish!");
      S.resetAt = S.t + 1.6;
    }
    // end of shot
    const out = Math.abs(p.x) > 6 || p.z < -8.5 || p.z > 5;
    const rest = p.y <= BALL_R + 0.001 && Math.hypot(v.x, v.z) < 0.35 && v.y === 0;
    if (!S.resetAt && (out || rest || S.t > 7)) { endShot(false); S.resetAt = S.t + (out ? 0.3 : 0.7); }
    if (S.resetAt && S.t >= S.resetAt) resetBall();
  }

  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (S.mode === "flying") {
      acc += dt;
      while (acc >= STEP && S.mode === "flying") { physics(STEP); acc -= STEP; }
      const w = new THREE.Vector3(S.vel.z, 0, -S.vel.x).multiplyScalar(0.6 / BALL_R);
      const a = w.length();
      if (a > 1e-3) ball.rotateOnWorldAxis(w.normalize(), a * dt);
    }
    S.pop = Math.min(1, S.pop + dt * 5);
    ball.position.copy(S.pos);
    ball.scale.setScalar(0.4 + 0.6 * (1 - Math.pow(1 - S.pop, 3)));
    // idle bob while waiting
    if (S.mode !== "flying") ball.position.y += Math.sin(now / 420) * 0.012;
    shadow.position.set(S.pos.x, 0.012, S.pos.z);
    const h = Math.max(0, S.pos.y - BALL_R);
    shadow.scale.setScalar(Math.max(0.5, 1.5 - h * 0.25)); shadow.material.opacity = Math.max(0.15, 0.9 - h * 0.18);
    S.bump = Math.max(0, S.bump - dt * 1.6);
    net.scale.set(1 + 0.08 * S.bump, 1 - 0.18 * Math.sin(S.bump * Math.PI) * 0.6 + 0.12 * S.bump, 1 + 0.08 * S.bump);
    renderer.render(scene, camera);
  }

  /* ---------- input ---------- */
  function onDown(e) {
    if (S.mode === "flying") { if (S.t > 0.8) resetBall(); return; }
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
    renderer.domElement.setPointerCapture(e.pointerId);
    S.mode = "aiming"; hint("Release to shoot · drag further for more power");
  }
  function onMove(e) {
    if (!drag || S.mode !== "aiming") return;
    const dy = drag.y - e.clientY, dx = e.clientX - drag.x;
    if (dy < 6) { aim.geometry.setDrawRange(0, 0); return; }
    updateAim(launchVelocity(dx, dy));
  }
  function onUp(e) {
    if (!drag) return;
    const dy = drag.y - e.clientY, dx = e.clientX - drag.x;
    drag = null;
    if (dy < 24) { S.mode = "ready"; aim.geometry.setDrawRange(0, 0); hint("Drag up from the ball and release to shoot"); return; }
    shoot(launchVelocity(dx, dy));
  }

  /* ---------- public ---------- */
  function resize() {
    const w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1 ? 70 : 52;
    camera.updateProjectionMatrix();
  }
  window.BasketGame = {
    start(el) {
      this.stop();
      box = el;
      renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      box.insertBefore(renderer.domElement, box.firstChild);
      build();
      S.score = 0; S.streak = 0; S.shots = 0; S.best = loadBest(); S.resetAt = 0; S.t = 0; acc = 0;
      resetBall(); hud(); resize();
      const c = renderer.domElement;
      c.addEventListener("pointerdown", onDown); c.addEventListener("pointermove", onMove);
      c.addEventListener("pointerup", onUp); c.addEventListener("pointercancel", onUp);
      ro = new ResizeObserver(resize); ro.observe(box);
      running = true; last = performance.now(); raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false; cancelAnimationFrame(raf);
      if (ro) { ro.disconnect(); ro = null; }
      if (renderer) { renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); renderer = null; }
      drag = null;
    },
    // exposed for automated checks
    _state: S
  };
})();
