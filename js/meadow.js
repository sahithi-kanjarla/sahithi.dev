/* A small dandelion meadow above the footer.
   Grass and dandelion clocks sway in a soft rolling breeze. Moving the pointer
   through the meadow is like a gust of wind: grass and flowers bend the way it
   blows, seeds are pulled loose and carried off. Pass over (or tap) a dandelion
   clock and its seeds lift off one after another and float away on the wind;
   a little later the clock grows back.
   Canvas only. Seed heads and flowers are drawn once into small images and
   reused, so each frame stays light. With reduced motion it is drawn once. */
(function () {
  const wrap = document.getElementById("meadow");
  if (!wrap) return;
  const cv = wrap.querySelector("canvas"), ctx = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PI = Math.PI, TAU = PI * 2;
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, k) => a + (b - a) * k;
  const easeOut = x => 1 - Math.pow(1 - x, 3);

  let W = 0, H = 0, dpr = 1, ground = 0, meadowH = 0, small = false;
  let blades = [], groups = [], clocks = [], flowers = [], seeds = [], petals = [];
  let t = 0, nextDrift = 2;
  const ptr = { x: -1e4, y: -1e4, vx: 0, lt: 0 };
  // moving the pointer through the meadow makes a gust: it follows the pointer,
  // rolls on a little in the same direction, and dies away gently
  const gust = { x: -1e4, s: 0, dir: 1 };

  /* ---------- seed head geometry (shared by every clock) ---------- */
  // directions on a sphere; the ones pointing down into the stem are left out
  const HEAD = [];
  (function () {
    const n = 110, g = PI * (3 - Math.sqrt(5)), cone = 1.0;
    for (let i = 0; i < n; i++) {
      const y = 1 - (i + .5) / n * 2, rr = Math.sqrt(1 - y * y), a = i * g;
      const d = [Math.cos(a) * rr, y, Math.sin(a) * rr];        // y points down on screen
      if (d[1] > .8) continue;
      // two unit vectors at right angles to d, to open the little parachute around it
      let u = Math.abs(d[1]) < .9 ? [0, 1, 0] : [1, 0, 0];
      const dot = u[0] * d[0] + u[1] * d[1] + u[2] * d[2];
      u = [u[0] - d[0] * dot, u[1] - d[1] * dot, u[2] - d[2] * dot];
      const ul = Math.hypot(u[0], u[1], u[2]); u = u.map(v => v / ul);
      const v = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]];
      const hairs = [];
      for (let j = 0; j < 11; j++) {
        const f = j / 11 * TAU + i * .7, s = Math.sin(cone), c = Math.cos(cone);
        hairs.push([d[0] * c + (u[0] * Math.cos(f) + v[0] * Math.sin(f)) * s,
                    d[1] * c + (u[1] * Math.cos(f) + v[1] * Math.sin(f)) * s]);
      }
      HEAD.push({ d, hairs, layer: d[2] < -.35 ? 0 : d[2] < .35 ? 1 : 2 });
    }
  })();
  const NS = HEAD.length;
  const LAYER_A = [.5, .78, 1];

  // draws a seed head centred at 0,0 into g; on[i] says which seeds are still attached
  function drawHead(g, r, on) {
    const body = g.createRadialGradient(0, 0, r * .1, 0, 0, r * 1.08);
    body.addColorStop(0, "rgba(214,212,200,.34)");
    body.addColorStop(.7, "rgba(228,226,216,.16)");
    body.addColorStop(1, "rgba(240,238,230,0)");
    g.fillStyle = body;
    g.beginPath(); g.arc(0, 0, r * 1.08, 0, TAU); g.fill();
    g.lineCap = "round";
    for (let L = 0; L < 3; L++) {
      const a = LAYER_A[L];
      if (L === 1) {          // the little seed bed shows through between back and front seeds
        g.fillStyle = "#c4b48a"; g.beginPath(); g.arc(0, 0, r * .13, 0, TAU); g.fill();
      }
      g.beginPath();
      for (let i = 0; i < NS; i++) {
        const s = HEAD[i];
        if (s.layer !== L || !on[i]) continue;
        g.moveTo(s.d[0] * r * .14, s.d[1] * r * .14);
        g.lineTo(s.d[0] * r * .64, s.d[1] * r * .64);
      }
      g.strokeStyle = `rgba(168,160,138,${a * .8})`; g.lineWidth = .45; g.stroke();
      g.beginPath();
      for (let i = 0; i < NS; i++) {
        const s = HEAD[i];
        if (s.layer !== L || !on[i]) continue;
        const px = s.d[0] * r * .64, py = s.d[1] * r * .64, hl = r * .4;
        for (const h of s.hairs) { g.moveTo(px, py); g.lineTo(px + h[0] * hl, py + h[1] * hl); }
      }
      g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 1.05; g.stroke();
      g.strokeStyle = `rgba(184,182,172,${a * .5})`; g.lineWidth = .36; g.stroke();
    }
  }

  function sprite(w, h, ox, oy, paint) {
    const c = document.createElement("canvas"), s = dpr * 1.5;
    c.width = Math.ceil(w * s); c.height = Math.ceil(h * s);
    const g = c.getContext("2d");
    g.setTransform(s, 0, 0, s, ox * s, oy * s);
    paint(g);
    return { c, w, h, ox, oy };
  }
  function headSprite(r, on) {
    const e = Math.ceil(r * 1.12 + 2);
    return sprite(e * 2, e * 2, e, e, g => drawHead(g, r, on));
  }
  function baldSprite(r, on) {
    const e = Math.ceil(r * 1.12 + 2);
    return sprite(e * 2, e * 2, e, e, g => {
      drawHead(g, r, on);
      g.fillStyle = "#c9b98f"; g.beginPath(); g.ellipse(0, 0, r * .17, r * .15, 0, 0, TAU); g.fill();
      g.fillStyle = "rgba(120,100,70,.5)";
      for (let i = 0; i < 9; i++) { const a = i * 2.4; g.beginPath(); g.arc(Math.cos(a) * r * .09, Math.sin(a) * r * .08, .45, 0, TAU); g.fill(); }
    });
  }

  // one loose seed: parachute on top, thin beak, small brown seed below
  let SEED = null;
  function seedSprite() {
    return sprite(20, 26, 10, 8, g => {
      g.lineCap = "round";
      g.strokeStyle = "rgba(150,142,120,.9)"; g.lineWidth = .5;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 9.5); g.stroke();
      g.fillStyle = "#8d7550"; g.beginPath(); g.ellipse(0, 11.4, .85, 2.3, 0, 0, TAU); g.fill();
      g.beginPath();
      const tilt = .35;
      for (let j = 0; j < 16; j++) {
        const f = j / 16 * TAU, c = 1.15;
        const x = Math.sin(c) * Math.cos(f), y = -Math.cos(c), z = Math.sin(c) * Math.sin(f);
        const yy = y * Math.cos(tilt) - z * Math.sin(tilt);
        g.moveTo(0, 0); g.lineTo(x * 6.5, yy * 6.5);
      }
      g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 1.1; g.stroke();
      g.strokeStyle = "rgba(160,158,148,.85)"; g.lineWidth = .4; g.stroke();
    });
  }

  // a yellow dandelion flower, seen a little from the side
  let FLOWER = null;
  function flowerSprite() {
    return sprite(22, 18, 11, 9, g => {
      g.lineCap = "round";
      g.strokeStyle = "#6f8a4a"; g.lineWidth = .9;      // green bracts curling under the flower
      g.beginPath();
      for (let i = -3; i <= 3; i++) { g.moveTo(i * .7, 2.4); g.quadraticCurveTo(i * 1.9, 4.5, i * 2.3, 6.2); }
      g.stroke();
      const rings = [["#f6c637", 8.2, 30], ["#f1b72a", 6.4, 26], ["#e8a51c", 4.6, 20], ["#d9901a", 2.6, 14]];
      rings.forEach(([col, rr, n], k) => {
        g.strokeStyle = col; g.lineWidth = 1.25 - k * .15;
        g.beginPath();
        for (let i = 0; i < n; i++) {
          const a = i / n * TAU + k * .4;
          g.moveTo(Math.cos(a) * rr * .2, Math.sin(a) * rr * .12 - k * .5);
          g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .5 - k * .55);
        }
        g.stroke();
      });
    });
  }

  // a small white daisy, tipped a little towards us
  let DAISY = null;
  function daisySprite() {
    return sprite(20, 14, 10, 7, g => {
      for (let i = 0; i < 13; i++) {
        const a = i / 13 * TAU;
        g.save(); g.scale(1, .58); g.rotate(a);
        g.fillStyle = "#ffffff"; g.strokeStyle = "rgba(170,168,155,.7)"; g.lineWidth = .45;
        g.beginPath(); g.ellipse(4.6, 0, 3.6, 1.25, 0, 0, TAU); g.fill(); g.stroke();
        g.restore();
      }
      g.fillStyle = "#e9b52c"; g.beginPath(); g.ellipse(0, 0, 2.1, 1.4, 0, 0, TAU); g.fill();
      g.fillStyle = "rgba(190,130,20,.6)"; g.beginPath(); g.ellipse(.3, .4, 1.2, .7, 0, 0, TAU); g.fill();
    });
  }

  function put(sp, x, y, rot, scale, alpha) {
    const c = Math.cos(rot) * scale * dpr, s = Math.sin(rot) * scale * dpr;
    ctx.setTransform(c, s, -s, c, x * dpr, y * dpr);
    ctx.globalAlpha = alpha;
    ctx.drawImage(sp.c, -sp.ox, -sp.oy, sp.w, sp.h);
  }

  /* ---------- the meadow ---------- */
  // back grass is pale and hazy, front grass is deeper and richer
  const LAYERS = [
    { per: 4.2, h: [14, 36], w: [1.3, 2.2], cols: ["#b7c59b", "#a9bb8b", "#c2cda6"], alpha: .85, sway: .16 },
    { per: 3.6, h: [16, 46], w: [1.4, 2.5], cols: ["#8ea866", "#7f9b5a", "#99b071"], alpha: .95, sway: .14 },
    { per: 4.8, h: [10, 32], w: [1.5, 2.7], cols: ["#617f45", "#6e8c4e", "#56733d"], alpha: 1, sway: .12 }
  ];

  function build() {
    small = W < 760;
    const k = small ? .75 : 1;
    blades = []; groups = [];
    LAYERS.forEach((L, li) => {
      const n = Math.round(W / L.per * k);
      L.cols.forEach(() => groups.push([]));
      for (let i = 0; i < n; i++) {
        const tall = Math.random() < .07;
        const b = { x: rand(-12, W + 12), h: (tall ? rand(48, 66) : rand(L.h[0], L.h[1])) * (small ? .85 : 1),
          w: rand(L.w[0], L.w[1]), lean: rand(-.28, .28), ph: rand(0, TAU), a: 0, v: 0, sway: L.sway, layer: li };
        b.stiff = 18 + 520 / b.h;
        b.a = b.lean;
        groups[li * 3 + ((Math.random() * 3) | 0)].push(b);
        blades.push(b);
      }
    });
    clocks = [];
    const nc = Math.max(6, Math.round(W / (small ? 58 : 82)));
    for (let i = 0; i < nc; i++) {
      const r = rand(12, 16.5) * (small ? .85 : 1);
      const c = { x: (i + .5) / nc * W + rand(-26, 26), h: rand(.58, .96) * meadowH, r, bend: rand(-.1, .1),
        a: 0, v: 0, state: "full", bt: 0, wait: 0, grow: 1, released: 0, order: null, keep: null,
        head: [0, 0], rot: 0, on: new Uint8Array(NS).fill(1) };
      c.a = c.bend; c.stiff = 9 + 300 / c.h;
      c.full = headSprite(r, c.on);
      clocks.push(c);
    }
    flowers = [];
    const nf = Math.round(nc * 1.6);
    for (let i = 0; i < nf; i++) {
      const daisy = i % 5 < 2;
      const f = { x: rand(12, W - 12), h: rand(.16, daisy ? .45 : .38) * meadowH, s: rand(.75, 1.05), bend: rand(-.15, .15), a: 0, v: 0,
        daisy, petals: 7, regrow: 0 };
      f.a = f.bend; f.stiff = 14 + 200 / f.h;
      flowers.push(f);
    }
    SEED = seedSprite(); FLOWER = flowerSprite(); DAISY = daisySprite(); petals = [];
  }

  let builtW = -1;
  function resize() {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    meadowH = wrap.getBoundingClientRect().height;
    ground = H - 1;
    // phones fire resize when the address bar hides; only rebuild if the width really changed
    if (Math.abs(W - builtW) > 1) { builtW = W; seeds = []; build(); }
  }

  // a breeze that rolls across the meadow in slow waves
  const wind = x => Math.sin(x * .0055 - t * .75) * .55 + Math.sin(x * .016 - t * 1.45 + 1.3) * .3 + Math.sin(x * .043 - t * 2.6) * .12;
  // how much the pointer pushes something standing at x whose top is at y
  function push(x, top) {
    if (ptr.x < -1e3) return 0;
    const dx = x - ptr.x, ad = Math.abs(dx);
    if (ad > 85) return 0;
    let f = 1 - ad / 85; f *= f;
    f *= clamp(1 - (top - ptr.y) / 45, 0, 1);          // pointer well above it: no touch
    return f * (Math.sign(dx) * .1 + clamp(ptr.vx * .0018, -.6, .6));
  }
  // how strongly the gust reaches x: strong just ahead of the pointer, a short wake behind
  function gustAt(x) {
    if (gust.s < .01) return 0;
    const dx = (x - gust.x) * gust.dir;
    let f = dx > 0 ? 1 - dx / 230 : 1 + dx / 90;
    if (f <= 0) return 0;
    f = f * f * (3 - 2 * f);
    return f * gust.s;
  }
  // the gust bends things the way it blows, with a little rustle
  const blowBend = (x, k) => { const g = gustAt(x); return g ? g * gust.dir * k * (1 + .22 * Math.sin(t * 11 + x * .13)) : 0; };
  function spring(o, target, dt) {
    o.v += ((target - o.a) * o.stiff - o.v * 4.2) * dt;
    o.a += o.v * dt;
  }

  function release(c, i, strength) {
    if (seeds.length > 220) return;                    // enough in the air already
    const s = HEAD[i], co = Math.cos(c.rot), si = Math.sin(c.rot);
    const lx = s.d[0] * c.r * .64, ly = s.d[1] * c.r * .64;
    const x = c.head[0] + lx * co - ly * si, y = c.head[1] + lx * si + ly * co;
    const ox = s.d[0] * co - s.d[1] * si, oy = s.d[0] * si + s.d[1] * co;
    const z = rand(.45, .88), sp = rand(.25, 1.25);
    seeds.push({ x, y, vx: c.dir[0] * strength * sp + ox * rand(18, 48), vy: c.dir[1] * strength * sp + oy * rand(14, 40) + rand(-12, 6),
      rot: Math.atan2(ox, -oy), ph: rand(0, TAU), fq: rand(.6, 1.5), lift: rand(-9, 5), drag: rand(.55, 1.3),
      z, age: 0, life: rand(9, 15) });
  }

  function blow(c) {
    // pointer motion sets the direction, the breeze always helps a little to the right and up
    let dx = gust.s > .1 ? gust.dir : (Math.abs(ptr.vx) > 30 ? Math.sign(ptr.vx) : 1), dy = -.4;
    const l = Math.hypot(dx, dy); dx /= l; dy /= l;
    c.dir = [dx, dy];
    c.power = 30 + clamp(Math.abs(ptr.vx) * .04, 0, 40) + gust.s * 40;
    // seeds facing the way the air goes leave first
    c.order = HEAD.map((s, i) => [i, s.d[0] * dx + s.d[1] * dy + rand(-.6, .6)]).sort((a, b) => b[1] - a[1]).map(p => p[0]);
    // one puff takes about a third to a half of the seeds, the rest stay on
    c.keep = NS - Math.round(NS * clamp(rand(.18, .28) + gust.s * .08, 0, .36));
    c.state = "blowing"; c.bt = 0; c.released = 0;
    // what the head will look like after the puff, drawn once now so each frame only blends two images
    const after = new Uint8Array(NS).fill(1);
    for (let j = 0; j < NS - c.keep; j++) after[c.order[j]] = 0;
    c.bald = baldSprite(c.r, after);
  }

  function step(dt) {
    t += dt;
    ptr.vx *= Math.pow(.03, dt);
    gust.s *= Math.pow(.3, dt);
    gust.x += gust.dir * 160 * gust.s * dt;
    for (const b of blades) {
      const target = b.lean + wind(b.x) * b.sway + Math.sin(t * 2.3 + b.ph) * .025 + push(b.x, ground - b.h) * .5 + blowBend(b.x, .75);
      spring(b, target, dt);
    }
    for (const f of flowers) {
      spring(f, f.bend + wind(f.x) * .1 + push(f.x, ground - f.h) * .5 + blowBend(f.x, .5), dt);
      const g = gustAt(f.x);
      if (g > .2 && f.petals > 0 && f.head && Math.random() < g * dt * 7) {
        f.petals--;
        petals.push({ x: f.head[0] + rand(-3, 3), y: f.head[1] + rand(-2, 2), vx: gust.dir * rand(40, 90) * g, vy: rand(-40, -10) * g,
          daisy: f.daisy, rot: rand(0, TAU), spin: rand(0, TAU), vs: rand(4, 9), ph: rand(0, TAU), age: 0, life: rand(5, 8), z: rand(.8, 1.15) });
      }
      if (f.petals < 7 && (f.regrow += dt) > 2.5) { f.petals++; f.regrow = 0; }
    }
    // petals are heavier than seeds: they tumble, flutter and settle back down once the gust has passed
    for (const p of petals) {
      p.age += dt;
      const g = gustAt(p.x);
      const ux = g * gust.dir * 140 + wind(p.x) * 10 + 6, uy = 14 - g * 55 + Math.sin(t * 3 + p.ph) * 10;
      const k = 1 - Math.exp(-dt * 1.4);
      p.vx += (ux - p.vx) * k; p.vy += (uy - p.vy) * k;
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.spin += p.vs * dt; p.rot += (p.vx * .01 + Math.sin(t * 2 + p.ph) * .6) * dt;
      if (p.y > ground - 3) { p.y = ground - 3; p.vy = 0; p.vx *= .9; if (p.life - p.age > 1) p.age = p.life - 1; }
    }
    petals = petals.filter(p => p.age < p.life && p.x > -30 && p.x < W + 30 && p.y > -30);
    for (const c of clocks) {
      spring(c, c.bend + wind(c.x) * .075 + push(c.x, ground - c.h) * .4 + blowBend(c.x, .38), dt);
      if (c.state === "full" && c.grow >= 1) {
        const dx = ptr.x - c.head[0], dy = ptr.y - c.head[1], rr = c.r + 13;
        const g = gustAt(c.x);
        if (dx * dx + dy * dy < rr * rr || g > .55) blow(c);
        // a lighter gust only pulls a few seeds loose
        else if (g > .15 && Math.random() < g * dt * 2.5) { c.dir = [gust.dir, -.35]; release(c, (Math.random() * NS) | 0, 40 * g); }
      }
      if (c.state === "blowing") {
        c.bt += dt;
        const p = clamp(c.bt / 1.4, 0, 1), want = Math.round((NS - c.keep) * (1 - (1 - p) * (1 - p)));
        while (c.released < want) {
          const i = c.order[c.released++];
          c.on[i] = 0;
          release(c, i, c.power);
        }
        if (p >= 1) { c.state = "bald"; c.wait = rand(5, 8); }
      } else if (c.state === "bald") {
        c.wait -= dt;
        if (c.wait <= 0) { c.state = "growing"; c.grow = 0; }
      } else if (c.state === "growing") {
        c.grow = Math.min(1, c.grow + dt / 2.6);
        if (c.grow >= 1) { c.state = "full"; c.on.fill(1); c.bald = null; }
      }
    }
    // loose seeds ride the breeze, rising and dipping, turning slowly
    for (const s of seeds) {
      s.age += dt;
      const g = gustAt(s.x);
      const ux = lerp(14 + wind(s.x) * 12 + Math.sin(s.y * .012 + t * .7 * s.fq + s.ph) * 11, gust.dir * 150, g);
      const uy = -6 + s.lift + Math.sin(s.x * .015 + t * .9 * s.fq + s.ph * 1.3) * 11 + Math.sin(s.y * .03 - t * .5 + s.ph) * 5;
      const k = 1 - Math.exp(-dt * s.drag * (g > .05 ? 1.2 : .45));   // seeds keep drifting the way they were blown
      s.vx += (ux * s.z - s.vx) * k;
      s.vy += (uy * s.z - s.vy) * k;
      s.x += s.vx * dt; s.y += s.vy * dt;
      const tilt = clamp(s.vx * .004, -.35, .35) + Math.sin(t * 1.2 + s.ph) * .18;
      s.rot += (tilt - s.rot) * (1 - Math.exp(-dt * 1.8));
    }
    seeds = seeds.filter(s => s.age < s.life && s.x < W + 30 && s.x > -30 && s.y > -30);
    // every few seconds a single seed slips away by itself
    nextDrift -= dt;
    if (nextDrift <= 0) {
      nextDrift = rand(1.8, 4);
      const c = clocks[(Math.random() * clocks.length) | 0];
      if (c && c.state === "full" && seeds.length < 80) {
        c.dir = [.9, -.45]; release(c, (Math.random() * NS) | 0, 18);
      }
    }
  }

  function drawGround() {
    const g = ctx.createLinearGradient(0, ground - meadowH, 0, ground);
    g.addColorStop(0, "rgba(246,240,224,0)");
    g.addColorStop(.55, "rgba(244,238,220,.55)");
    g.addColorStop(1, "rgba(232,230,208,.85)");
    ctx.fillStyle = g;
    ctx.fillRect(0, ground - meadowH, W, meadowH + 1);
  }

  // all blades of one colour go into one path, so the whole meadow is a handful of fills
  function drawGroup(gi) {
    const L = LAYERS[(gi / 3) | 0], list = groups[gi];
    if (!list.length) return;
    ctx.fillStyle = L.cols[gi % 3]; ctx.globalAlpha = L.alpha;
    ctx.beginPath();
    for (const b of list) {
      const s = Math.sin(b.a), c = Math.cos(b.a), sh = Math.sin(b.a * .45);
      const tx = b.x + s * b.h, ty = ground - c * b.h;
      const mx = b.x + sh * b.h * .55, my = ground - b.h * .56;
      ctx.moveTo(b.x - b.w, ground + 1);
      ctx.quadraticCurveTo(mx - b.w * .45, my, tx, ty);
      ctx.quadraticCurveTo(mx + b.w * .45, my, b.x + b.w, ground + 1);
    }
    ctx.fill();
  }

  function stemPath(x, h, a, w, col) {
    const s = Math.sin(a), c = Math.cos(a);
    const hx = x + s * h, hy = ground - c * h;
    ctx.strokeStyle = col; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x, ground + 1);
    ctx.quadraticCurveTo(x + Math.sin(a * .5) * h * .45, ground - h * .6, hx, hy);
    ctx.stroke();
    return [hx, hy];
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, W, H);
    drawGround();
    drawGroup(0); drawGroup(1); drawGroup(2);
    ctx.lineCap = "round";
    // stems first so the heads sit on top of them
    ctx.globalAlpha = 1;
    for (const f of flowers) f.head = stemPath(f.x, f.h, f.a, 1.3, "#7d9858");
    for (const c of clocks) { c.head = stemPath(c.x, c.h, c.a, 1.55, "#93a571"); c.rot = c.a * .6; }
    for (const f of flowers) put(f.daisy ? DAISY : FLOWER, f.head[0], f.head[1], f.a * .5, f.s, 1);
    for (const c of clocks) {
      const [x, y] = c.head;
      if (c.state === "full") put(c.full, x, y, c.rot, 1, 1);
      else if (c.state === "blowing") {
        const p = easeOut(clamp(c.released / Math.max(1, NS - c.keep), 0, 1));
        put(c.bald, x, y, c.rot, 1, p);
        put(c.full, x, y, c.rot, 1, 1 - p);
      } else {
        const g = c.state === "growing" ? easeOut(c.grow) : 0;
        if (g < 1) put(c.bald, x, y, c.rot, 1, 1 - g);
        if (g > 0) put(c.full, x, y, c.rot, .3 + .7 * g, g);
      }
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGroup(3); drawGroup(4); drawGroup(5);
    drawGroup(6); drawGroup(7); drawGroup(8);
    for (const s of seeds) {
      let a = Math.min(1, s.age / .25) * clamp((s.life - s.age) / 2.5, 0, 1) * clamp(s.y / 70, 0, 1);
      if (a > .01) put(SEED, s.x, s.y, s.rot, s.z, a);
    }
    // petals turn over as they tumble, so they flash thin and wide
    for (const p of petals) {
      const a = Math.min(1, p.age / .2) * clamp(p.life - p.age, 0, 1), fl = Math.cos(p.spin);
      const c = Math.cos(p.rot) * dpr * p.z, sn = Math.sin(p.rot) * dpr * p.z;
      ctx.setTransform(c, sn, -sn * fl, c * fl, p.x * dpr, p.y * dpr);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.daisy ? "#ffffff" : (fl > 0 ? "#f4c43a" : "#e6a523");
      ctx.beginPath(); ctx.ellipse(0, 0, p.daisy ? 3.4 : 2.6, p.daisy ? 1.2 : 1.05, 0, 0, TAU); ctx.fill();
      if (p.daisy) { ctx.strokeStyle = "rgba(160,158,145,.75)"; ctx.lineWidth = .45; ctx.stroke(); }
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
  }

  // pointer: hover on desktop, touch or drag on phones
  function onPointer(e) {
    const r = cv.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (y < 0 || y > H || x < 0 || x > W) { ptr.x = ptr.y = -1e4; ptr.vx = 0; return; }
    if (ptr.x > -1e3) {
      const dtp = Math.max(.008, (e.timeStamp - ptr.lt) / 1000);
      ptr.vx += ((x - ptr.x) / dtp - ptr.vx) * .5;
    }
    if (ptr.x > -1e3 && y > ground - meadowH - 40) {
      const moved = x - ptr.x;
      if (Math.abs(moved) > .5) {
        gust.x = x;
        if (Math.abs(moved) > 1.5) gust.dir = Math.sign(moved);   // the wind blows the way the mouse goes
        // slow moves just stir the grass, quick sweeps blow the seeds away
        const dtp = Math.max(.008, (e.timeStamp - ptr.lt) / 1000);
        gust.s = Math.max(gust.s, clamp(Math.abs(moved) / dtp / 900, 0, 1));
      }
    }
    ptr.lt = e.timeStamp; ptr.x = x; ptr.y = y;
  }
  addEventListener("resize", () => { resize(); if (still) draw(); });
  resize();
  if (still) { for (const c of clocks) { c.head = [0, 0]; } draw(); return; }

  addEventListener("pointermove", onPointer, { passive: true });
  addEventListener("pointerdown", onPointer, { passive: true });
  document.addEventListener("pointerleave", () => { ptr.x = ptr.y = -1e4; ptr.vx = 0; });
  addEventListener("pointerup", e => { if (e.pointerType !== "mouse") { ptr.x = ptr.y = -1e4; ptr.vx = 0; } });

  // only animate while the meadow is on screen
  let visible = false, last = 0, raf = 0;
  function frame(now) {
    const dt = Math.min(.04, Math.max(0, (now - last) / 1000));
    last = now;
    step(dt); draw();
    raf = visible ? requestAnimationFrame(frame) : 0;
  }
  new IntersectionObserver(es => {
    visible = es[0].isIntersecting;
    if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }, { rootMargin: "150px" }).observe(wrap);
  draw();
})();
