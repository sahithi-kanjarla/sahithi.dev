/* One tiny stick figure that walks along the bottom of the page as you scroll.
   It web-swings back to the start of each new section and does something
   different in every section. Pure canvas, no assets, off for reduced motion. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const home = document.getElementById("home");
  const shell = document.querySelector(".shell");
  if (!home || !shell) return;

  const cv = document.createElement("canvas");
  cv.id = "buddy";
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:6";
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");

  const INK = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#0a0a0a";
  const GOLD = "#c9a24a", ORANGE = "#e07a3a", BLUE = "#4a7fd6", GREEN = "#5d9a5a", WEB = "rgba(10,10,10,.45)";

  // body proportions in px (about 40px tall)
  const HEAD = 4.6, TORSO = 13, UARM = 7.5, FARM = 7, THIGH = 8.5, SHIN = 8.5;
  const PI = Math.PI;

  // section id -> what the figure does there
  const ACTS = {
    top: "wave", projects: "code", experience: "ladder", leadership: "flag",
    skills: "juggle", achievements: "trophy", fun: "dribble", education: "read"
  };
  // activities that keep their prop while walking
  const CARRY = { flag: 1, trophy: 1, dribble: 1, read: 1 };

  const ids = Object.keys(ACTS);
  const secs = ids.map(id => document.getElementById(id));

  let W = 0, H = 0, dpr = 1;
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener("resize", resize);
  resize();

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;

  /* ---------- poses: angles from straight down, positive = forward ---------- */
  const BASE = { lean: 0, hy: 0, thL: .05, shL: .05, thR: -.05, shR: -.05, uaL: .12, faL: .3, uaR: .12, faR: .3, tilt: 0 };
  const P = o => Object.assign({}, BASE, o);
  const KEYS = Object.keys(BASE);
  const mix = (a, b, k) => { const o = {}; KEYS.forEach(n => o[n] = lerp(a[n], b[n], k)); return o; };

  function walk(ph) {
    const s = Math.sin(ph);
    const thL = .45 * s, thR = -.45 * s;
    return P({
      lean: .1, thL, thR,
      shL: thL - .7 * Math.max(0, Math.sin(ph + 1.2)),
      shR: thR - .7 * Math.max(0, Math.sin(ph + 1.2 + PI)),
      uaL: -.4 * s, faL: -.4 * s + .35, uaR: .4 * s, faR: .4 * s + .35
    });
  }
  const SIT = { thL: 1.5, thR: 1.5, shL: .05, shR: -.05 };

  const POSES = {
    wave: t => P({ uaR: 2.5, faR: 2.9 + .35 * Math.sin(t * 9), tilt: .1 }),
    code: t => P(Object.assign({}, SIT, { lean: .15, tilt: .3, uaL: .5, uaR: .5,
      faL: 1.45 + .07 * Math.sin(t * 22), faR: 1.45 + .07 * Math.sin(t * 22 + 2) })),
    ladder: t => {
      const v = Math.abs(Math.sin(t * .9)), ph = t * 6;
      return P({ hy: 30 * (1 - Math.cos(t * .9)) / 2, lean: .05,
        thL: 1 + .45 * v * Math.sin(ph), shL: -.2, thR: 1 - .45 * v * Math.sin(ph), shR: -.2,
        uaL: 2.45 - .35 * v * Math.sin(ph), faL: 2.85, uaR: 2.45 + .35 * v * Math.sin(ph), faR: 2.85, tilt: -.2 });
    },
    flag: t => {
      const a = Math.max(0, Math.sin(t * 4)), b = Math.max(0, Math.sin(t * 4 + PI));
      return P({ thL: .6 * a, shL: 0, thR: .6 * b, shR: 0, uaR: 1, faR: 2.4 });
    },
    juggle: t => P({ uaL: .35, uaR: .35, faL: 1.5 + .18 * Math.sin(t * 10.5), faR: 1.5 + .18 * Math.sin(t * 10.5 + PI), tilt: -.35 }),
    trophy: t => {
      const j = Math.max(0, Math.sin(t * 3.2));
      return P({ hy: 9 * j, thL: .5 * j, shL: -.3 * j, thR: .3 * j, shR: -.5 * j, uaL: 2.85, faL: 3.05, uaR: 2.85, faR: 3.05, tilt: -.15 });
    },
    dribble: t => {
      const b = Math.abs(Math.sin(PI * t / .55));
      return P({ lean: .18, thL: .4, shL: -.25, thR: .15, shR: -.4, uaR: .55, faR: .75 + .45 * b, tilt: .15 });
    },
    read: () => P(Object.assign({}, SIT, { lean: .05, uaL: .4, uaR: .4, faL: 1.95, faR: 1.95, tilt: .2 })),
    swing: () => P({ lean: .1, thL: .9, shL: .1, thR: .5, shR: -.35, uaL: -.6, faL: -.2 })
  };
  const SIT_ACTS = { code: 1, read: 1 };

  // arm positions used while carrying props around
  const HOLD = {
    flag: { uaR: 1, faR: 2.4 },
    trophy: { uaR: 2.85, faR: 3.05 },
    read: { uaR: .4, faR: 1.95, uaL: .4, faL: 1.95 }
  };

  /* ---------- drawing ---------- */
  function limb(x, y, a1, l1, a2, l2, f) {
    const kx = x + Math.sin(a1) * l1 * f, ky = y + Math.cos(a1) * l1;
    const ex = kx + Math.sin(a2) * l2 * f, ey = ky + Math.cos(a2) * l2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(kx, ky); ctx.lineTo(ex, ey); ctx.stroke();
    return [ex, ey];
  }
  const drop = (a1, a2) => THIGH * Math.cos(a1) + SHIN * Math.cos(a2);

  // draws the figure with hip at (hx, hy); returns joint positions
  function figure(hx, hy, p, f) {
    const sx = hx + Math.sin(p.lean) * TORSO * f, sy = hy - Math.cos(p.lean) * TORSO;
    const shx = hx + Math.sin(p.lean) * (TORSO - 1.5) * f, shy = hy - Math.cos(p.lean) * (TORSO - 1.5);
    const hcx = sx + Math.sin(p.lean + p.tilt) * (HEAD + .6) * f, hcy = sy - Math.cos(p.lean + p.tilt) * (HEAD + .6);
    ctx.lineWidth = 1.8; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = INK;

    ctx.globalAlpha = .45;                                  // far limbs
    const footL = limb(hx, hy, p.thL, THIGH, p.shL, SHIN, f);
    const handL = limb(shx, shy, p.uaL, UARM, p.faL, FARM, f);
    ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(sx, sy); ctx.stroke();
    ctx.beginPath(); ctx.arc(hcx, hcy, HEAD, 0, PI * 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.stroke();
    const footR = limb(hx, hy, p.thR, THIGH, p.shR, SHIN, f);
    const handR = limb(shx, shy, p.uaR, UARM, p.faR, FARM, f);
    return { handL, handR, footL, footR, head: [hcx, hcy] };
  }

  function line(x1, y1, x2, y2, color, w) {
    ctx.strokeStyle = color || INK; ctx.lineWidth = w || 1.5;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  function dot(x, y, r, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, PI * 2); ctx.fill(); }

  // props drawn behind the figure
  function propsBack(act, hx, hy, ground, f, t) {
    if (act === "ladder") {
      const lx = hx + f * 9, top = ground - 62;
      ctx.globalAlpha = .7;
      line(lx - 4, ground, lx - 4, top); line(lx + 4, ground, lx + 4, top);
      for (let y = ground - 6; y > top; y -= 8) line(lx - 4, y, lx + 4, y, INK, 1.2);
      ctx.globalAlpha = 1;
      star(lx, top - 7, 4.5 + .6 * Math.sin(t * 4));
    }
    if (SIT_ACTS[act]) {                                   // a little stool
      ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.globalAlpha = .7;
      ctx.strokeRect(hx - 6, hy + 1, 9, ground - hy - 1);
      ctx.globalAlpha = 1;
    }
  }
  function star(x, y, r) {
    ctx.fillStyle = GOLD; ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -PI / 2 + i * PI / 5, rr = i % 2 ? r * .45 : r;
      ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill();
  }
  function cap(j, f) {                                    // graduation cap
    const [x, y] = j.head;
    ctx.fillStyle = INK;
    ctx.fillRect(x - 3.5, y - HEAD - 1.5, 7, 2.5);
    ctx.beginPath(); ctx.moveTo(x - 8, y - HEAD - 1.5); ctx.lineTo(x, y - HEAD - 5); ctx.lineTo(x + 8, y - HEAD - 1.5); ctx.lineTo(x, y - HEAD + 1.5); ctx.closePath(); ctx.fill();
    line(x - f * 6, y - HEAD - 2, x - f * 7, y - HEAD + 5, GOLD, 1.2);
  }

  // props drawn in front of the figure
  function propsFront(act, j, hx, hy, ground, f, t, walking) {
    const [rx, ry] = j.handR;
    if (act === "code" && !walking) {
      const bx = hx + f * 4, by = hy - 2;
      line(bx, by, bx + f * 12, by, INK, 2);
      line(bx + f * 12, by, bx + f * 16, by - 10, INK, 2);
      const k = (t % 3.2) / 3.2;                            // floating "</>"
      if (k < .6) {
        ctx.globalAlpha = Math.sin(k / .6 * PI);
        ctx.fillStyle = GOLD; ctx.font = "600 8px 'Geist Mono', monospace"; ctx.textAlign = "center";
        ctx.fillText("</>", bx + f * 14, by - 16 - k * 10);
        ctx.globalAlpha = 1;
      }
    }
    if (act === "flag") {
      line(rx, ry + 9, rx, ry - 22, INK, 1.4);
      const top = ry - 22;
      ctx.fillStyle = GOLD; ctx.beginPath(); ctx.moveTo(rx, top);
      for (let i = 0; i <= 8; i++) ctx.lineTo(rx + f * i * 2, top + Math.sin(t * 7 - i * .7) * 1.6 * (i / 8));
      for (let i = 8; i >= 0; i--) ctx.lineTo(rx + f * i * 2, top + 9 + Math.sin(t * 7 - i * .7) * 1.6 * (i / 8));
      ctx.closePath(); ctx.fill();
    }
    if (act === "juggle" && !walking) {
      const [lx, ly] = j.handL, cols = [BLUE, GOLD, GREEN];
      for (let k = 0; k < 3; k++) {
        const u = (t / 1.1 + k / 3) % 1, s = (u % .5) / .5;
        const ax = u < .5 ? lx - 4 : rx + 4, bx = u < .5 ? rx + 4 : lx - 4;
        const y = lerp(u < .5 ? ly : ry, u < .5 ? ry : ly, s) - 4 - 26 * 4 * s * (1 - s);
        dot(lerp(ax, bx, s), y, 2.3, cols[k]);
      }
    }
    if (act === "trophy") {
      const [lx, ly] = j.handL, x = walking ? rx : (lx + rx) / 2, y = Math.min(ly, ry) - 2;
      ctx.fillStyle = GOLD; ctx.beginPath();
      ctx.moveTo(x - 5, y - 9); ctx.lineTo(x + 5, y - 9); ctx.lineTo(x + 3, y - 3); ctx.lineTo(x - 3, y - 3); ctx.closePath(); ctx.fill();
      ctx.fillRect(x - .8, y - 3, 1.6, 3); ctx.fillRect(x - 3, y, 6, 1.8);
      if (!walking && Math.sin(t * 3.2) > .85) { star(x - 9, y - 12, 2.2); star(x + 9, y - 14, 2.6); }
    }
    if (act === "dribble") {
      const b = Math.abs(Math.sin(PI * t / (walking ? .4 : .55)));
      const r = 3.6, bx = rx + f * 2.5;
      const by = lerp(ground - r, ry + r, b);
      dot(bx, by, r, ORANGE);
      ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = .8;
      ctx.beginPath(); ctx.moveTo(bx - r, by); ctx.lineTo(bx + r, by); ctx.stroke();
    }
    if (act === "read") {
      const flip = (t % 4) / 4, x = rx + f * 1, y = ry - 1;
      ctx.fillStyle = "#fff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x, y + 3); ctx.lineTo(x - f * 5, y - 5); ctx.lineTo(x - f * 1, y - 7); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y + 3); ctx.lineTo(x + f * 5, y - 5); ctx.lineTo(x + f * 1, y - 7); ctx.closePath(); ctx.fillStyle = GOLD; ctx.fill(); ctx.stroke();
      if (!walking && flip > .85) {                         // page turning
        const a = (flip - .85) / .15;
        line(x, y + 3, x + f * lerp(4, -4, a), y - 6, INK, 1);
      }
      cap(j, f);
    }
  }

  /* ---------- scroll tracking ---------- */
  const st = { x: null, face: 1, moving: 0, phase: 0, swing: null, t: 0 };

  function measure() {
    const r = shell.getBoundingClientRect();
    const pad = W < 760 ? 24 : 34;
    const left = r.left + pad, right = r.right - pad;
    const mid = H * .5;
    let idx = 0;
    for (let i = 1; i < secs.length; i++) if (secs[i] && secs[i].getBoundingClientRect().top <= mid) idx = i;
    const cur = secs[idx];
    if (!cur) return { left, right, idx, tx: left };
    let start = cur.getBoundingClientRect().top;
    if (idx === 0) start = -scrollY + mid;                // hero starts at the left on load
    let end = idx + 1 < secs.length && secs[idx + 1] ? secs[idx + 1].getBoundingClientRect().top : cur.getBoundingClientRect().bottom;
    const prog = end > start ? clamp((mid - start) / (end - start), 0, 1) : 1;
    return { left, right, idx, tx: lerp(left, right, prog) };
  }

  function startSwing(x0, x1) {
    const half = Math.abs(x1 - x0) / 2, lift = clamp(half * .3, 26, 70), dip = lift * .7;
    const R = (half * half + dip * dip) / (2 * dip);
    st.swing = { x0, x1, mid: (x0 + x1) / 2, dir: Math.sign(x1 - x0) || 1, lift, dip, R,
      th: Math.asin(clamp(half / R, 0, 1)), u: 0, dur: .9 + half / 700 };
  }

  /* ---------- loop ---------- */
  let last = performance.now(), lastDraw = 0, shown = true;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    if (home.hidden) { if (shown) { ctx.clearRect(0, 0, W, H); shown = false; } st.x = null; return; }
    shown = true;
    st.t += dt;

    const m = measure(), span = m.right - m.left;
    if (st.x === null) st.x = m.tx;
    if (!st.swing && Math.abs(m.tx - st.x) > span * .45 && span > 120) startSwing(st.x, m.tx);

    const ground = H - (W < 760 ? 10 : 14);
    const baseHip = ground - THIGH - SHIN;
    const act = ACTS[ids[m.idx]];
    let hx, hy, pose, rot = 0, web = null;

    if (st.swing) {
      const s = st.swing;
      s.u += dt / s.dur;
      const u = Math.min(1, s.u);
      st.face = s.dir;
      if (u < .18) {                                        // shoot web, get pulled up
        const k = ease(u / .18);
        hx = s.x0; hy = baseHip - s.lift * k;
        pose = mix(P({}), POSES.swing(), k);
        web = k;
      } else if (u < .82) {                                 // pendulum swing
        const k = ease((u - .18) / .64), phi = lerp(-s.th, s.th, k);
        hx = s.mid + s.dir * s.R * Math.sin(phi);
        hy = baseHip - (s.lift - s.dip + s.R * (1 - Math.cos(phi)));
        pose = POSES.swing(); web = 1;
        pose.lean = .1 + phi * .6;
      } else {                                              // let go, flip, land
        const k = (u - .82) / .18;
        hx = s.x1; hy = baseHip - s.lift * (1 - k * k);
        pose = mix(POSES.swing(), P({}), k);
        rot = s.dir * PI * 2 * ease(k);
      }
      st.x = hx;
      if (u >= 1) { st.swing = null; st.x = s.x1; }
      if (web !== null) {                                   // anchor far above the arc
        const ax = s.mid, ay = baseHip - (s.lift - s.dip) - s.R;
        web = { ax, ay, k: web };
      }
      st.moving = 0;
    } else {
      const dx = m.tx - st.x, step = dx * Math.min(1, dt * 6);
      st.x += step;
      if (Math.abs(dx) > .6) st.face = Math.sign(dx);
      st.phase += Math.abs(step) * .2;
      const target = clamp(Math.abs(step) / dt / 50, 0, 1);
      st.moving += (target - st.moving) * Math.min(1, dt * 8);
      hx = st.x;
      let a = POSES[act](st.t);
      if (st.moving > .02) {
        let w = walk(st.phase);
        if (CARRY[act] && HOLD[act]) w = Object.assign(w, HOLD[act]);
        if (act === "dribble") w = Object.assign(w, { uaR: .55, faR: .75 + .45 * Math.abs(Math.sin(PI * st.t / .4)) });
        a = mix(a, w, ease(st.moving));
      }
      pose = a;
      hy = ground - Math.max(drop(pose.thL, pose.shL), drop(pose.thR, pose.shR)) - pose.hy;
    }

    // idle activities animate at ~30fps to stay light
    const busy = st.swing || st.moving > .02;
    if (!busy && now - lastDraw < 32) return;
    lastDraw = now;

    ctx.clearRect(0, 0, W, H);
    const f = st.face, walking = st.moving > .5;
    const air = Math.max(0, ground - (hy + THIGH + SHIN));
    ctx.fillStyle = "rgba(0,0,0,.12)";                      // shadow
    ctx.beginPath(); ctx.ellipse(hx, ground + 1, Math.max(2, 9 - air * .06), 1.6, 0, 0, PI * 2); ctx.fill();

    if (web) {                                              // aim the near arm at the anchor
      const shx = hx + Math.sin(pose.lean) * (TORSO - 1.5) * f, shy = hy - Math.cos(pose.lean) * (TORSO - 1.5);
      const ang = Math.atan2((web.ax - shx) * f, web.ay - shy);
      pose.uaR = pose.faR = ang;
    }

    ctx.save();
    if (rot) { ctx.translate(hx, hy - 6); ctx.rotate(rot); ctx.translate(-hx, -(hy - 6)); }
    if (!st.swing && !walking) propsBack(act, hx, hy, ground, f, st.t);
    const j = figure(hx, hy, pose, f);
    if (!st.swing) propsFront(act, j, hx, hy, ground, f, st.t, walking);
    ctx.restore();

    if (web) {
      const [x, y] = j.handR;
      line(x, y, lerp(x, web.ax, web.k), lerp(y, web.ay, web.k), WEB, 1);
    }
  }
  requestAnimationFrame(frame);
})();
