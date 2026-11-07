/* Continuously falling leaves, tinted from the banner palette. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = document.getElementById("leaves");
  const ctx = cv.getContext("2d");
  const COLORS = ["#6f8f4e", "#8aa65b", "#a3b86c", "#c9a24a", "#e0a35a", "#d98b4a", "#5d7a4f"];
  let W = 0, H = 0, dpr = 1;

  // pointed-oval leaf with a midrib, drawn once and reused
  const leaf = new Path2D();
  leaf.moveTo(0, -1);
  leaf.bezierCurveTo(0.9, -0.55, 0.85, 0.45, 0, 1);
  leaf.bezierCurveTo(-0.85, 0.45, -0.9, -0.55, 0, -1);

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    const r = cv.parentElement.getBoundingClientRect(); W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn(initial) {
    return {
      x: initial ? Math.random() * W : W * (0.6 + Math.random() * 0.45),
      y: initial ? Math.random() * H * 0.8 : H * (0.0 + Math.random() * 0.3),
      vx: -(45 + Math.random() * 60),
      size: 6 + Math.random() * 8,
      vy: 10 + Math.random() * 20,
      amp: 8 + Math.random() * 14,
      freq: 0.4 + Math.random() * 0.7,
      ph: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 1.4,
      flip: Math.random() * Math.PI * 2,
      vf: 0.8 + Math.random() * 1.4,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      a: 0.55 + Math.random() * 0.35,
      t: 0
    };
  }

  let leaves = [];
  function fill() {
    const n = Math.round(Math.min(16, Math.max(8, W / 55)));
    leaves = Array.from({ length: n }, () => spawn(true));
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < leaves.length; i++) {
      const l = leaves[i];
      l.t += dt;
      l.y += l.vy * dt;
      l.x += l.vx * dt;
      l.rot += l.vr * dt;
      l.flip += l.vf * dt;
      const x = l.x + Math.sin(l.t * l.freq + l.ph) * l.amp;
      if (l.y > H + 10 || l.x < -30) { leaves[i] = spawn(false); continue; }
      ctx.save();
      ctx.translate(x, l.y);
      ctx.rotate(l.rot);
      ctx.scale(l.size * (0.35 + 0.65 * Math.abs(Math.cos(l.flip))), l.size);
      ctx.globalAlpha = l.a;
      ctx.fillStyle = l.color;
      ctx.fill(leaf);
      ctx.globalAlpha = l.a * 0.55;
      ctx.strokeStyle = "rgba(40,55,30,.8)";
      ctx.lineWidth = 0.06;
      ctx.beginPath(); ctx.moveTo(0, -0.95); ctx.lineTo(0, 0.95); ctx.stroke();
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }

  addEventListener("resize", () => { resize(); fill(); });
  resize(); fill();
  requestAnimationFrame(frame);
})();
