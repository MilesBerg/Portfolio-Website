'use strict';
{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const TAU = Math.PI * 2;
  const K = '#0a0a0a', W = '#ffffff', HTML = '#ff5426', CSS_ = '#2e6bff', JS = '#ffd60a';
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (a, b) => a + Math.random() * (b - a);
  const face = (px, weight = 700) => `${weight} ${px}px Archivo, Arial, sans-serif`;

  /* ---------- One animation loop; only what is on screen runs ---------- */
  let moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saved = (() => { try { return localStorage.getItem('motion'); } catch { return null; } })();
  if (saved) moving = saved === 'on';

  const actors = new Map();
  const onStage = new IntersectionObserver(entries => {
    for (const e of entries) actors.get(e.target).visible = e.isIntersecting;
  }, { rootMargin: '60px' });
  function act(el, tick) {
    actors.set(el, { tick, visible: false });
    onStage.observe(el);
  }
  let last = performance.now();
  requestAnimationFrame(function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (moving) for (const a of actors.values()) if (a.visible) a.tick(dt, now / 1000);
    requestAnimationFrame(frame);
  });

  const motionBtn = $('#motion');
  function setMotion(on) {
    moving = on;
    root.classList.toggle('still', !on);
    motionBtn.textContent = on ? 'Pause motion' : 'Turn motion on';
    motionBtn.setAttribute('aria-pressed', on);
    dispatchEvent(new Event('motionchange'));
  }
  motionBtn.addEventListener('click', () => {
    setMotion(!moving);
    try { localStorage.setItem('motion', moving ? 'on' : 'off'); } catch {}
  });
  setMotion(moving);

  /* ---------- Canvas helper: sharp, resizes, tracks the pointer ---------- */
  function surface(canvas, onSize) {
    const ctx = canvas.getContext('2d');
    const s = { canvas, ctx, w: 0, h: 0, px: 0, py: 0, over: false };
    new ResizeObserver(() => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h || (w === s.w && h === s.h)) return;
      const d = Math.min(devicePixelRatio || 1, 2);
      s.w = w; s.h = h;
      canvas.width = w * d; canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      onSize?.(s);
    }).observe(canvas);
    const move = e => {
      const r = canvas.getBoundingClientRect();
      s.px = e.clientX - r.left; s.py = e.clientY - r.top; s.over = true;
    };
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerdown', move);
    for (const n of ['pointerleave', 'pointercancel']) canvas.addEventListener(n, () => { s.over = false; });
    return s;
  }

  /* ---------- Text split for animation, still read as one string ---------- */
  for (const h of $$('h2')) {
    const text = h.textContent;
    h.setAttribute('aria-label', text);
    let i = 0;
    h.replaceChildren(...text.split(/( )/).map(word => {
      if (word === ' ') return ' ';
      const w = document.createElement('span');
      w.style.whiteSpace = 'nowrap';
      w.setAttribute('aria-hidden', 'true');
      for (const ch of word) {
        const c = document.createElement('span');
        c.className = 'c'; c.textContent = ch; c.style.setProperty('--i', i++);
        w.append(c);
      }
      return w;
    }));
  }
  const words = [];
  const big = $('.big');
  big.replaceChildren(...big.textContent.split(/( )/).map(t => {
    if (t === ' ') return ' ';
    const s = document.createElement('span');
    s.className = 'word'; s.textContent = t; words.push(s);
    return s;
  }));

  /* ---------- Hero name: letters roll through the accent colors ---------- */
  const reels = $$('h1 .line').flatMap((el, row) => {
    const cells = [...el.textContent].map((ch, i) => {
      const cell = document.createElement('i'), reel = document.createElement('span');
      // The first and last copies match, so a finished roll can restart unseen.
      for (const color of [K, HTML, CSS_, JS, K]) {
        const b = document.createElement('b');
        b.textContent = ch; b.style.color = color;
        reel.append(b);
      }
      cell.append(reel);
      const r = { reel, order: i + row * 2, anim: null };
      cell.addEventListener('pointerenter', () => roll(r));
      return { cell, r };
    });
    el.replaceChildren(...cells.map(c => c.cell));
    return cells.map(c => c.r);
  });
  function roll(r, delay = 0, from = '0%') {
    if (!moving || r.anim?.playState === 'running') return;
    r.anim = r.reel.animate(
      [{ transform: `translateY(${from})` }, { transform: 'translateY(-80%)' }],
      { duration: 1150, delay, easing: 'cubic-bezier(.7, 0, .15, 1)', fill: 'backwards' });
  }
  const rollAll = from => reels.forEach(r => roll(r, r.order * 75, from));
  rollAll('20%');
  $('h1').addEventListener('click', () => rollAll());
  let nextRoll = 7;
  act($('h1'), dt => { if ((nextRoll -= dt) < 0) { nextRoll = 8; rollAll(); } });

  /* ---------- Portrait: strips slide together, then trade black and white for color ---------- */
  const portrait = $('#portrait'), frame = $('.frame', portrait), photo = $('.base', portrait);
  const STRIPS = 7;
  for (const kind of ['bw', 'color']) for (let i = 0; i < STRIPS; i++) {
    const img = new Image();
    img.src = kind === 'bw' ? 'img/miles-berg-bw.jpg' : 'img/miles-berg.jpg';
    img.alt = ''; img.className = `strip ${kind}`;
    img.style.setProperty('--i', i);
    img.style.setProperty('--l', `${i / STRIPS * 100}%`);
    img.style.setProperty('--r', `${(1 - (i + 1) / STRIPS) * 100}%`);
    img.style.setProperty('--from', i % 2 ? '-101%' : '101%');
    frame.append(img);
  }
  let nextSwap = 3.5;
  const swap = on => { portrait.classList.toggle('color', on); nextSwap = 5; };
  act(portrait, dt => { if ((nextSwap -= dt) < 0) swap(!portrait.classList.contains('color')); });
  portrait.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') swap(true); });
  portrait.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') nextSwap = 2; });
  portrait.addEventListener('click', () => swap(!portrait.classList.contains('color')));

  /* ---------- Marquee: speeds up and leans with the scroll ---------- */
  const strip = $('.marquee div');
  const stack = [['HTML', HTML], ['CSS', CSS_], ['JavaScript', JS], ['Python'], ['Java'], ['C#'], ['React'], ['Angular'], ['Django'], ['Node.js']];
  for (let n = 0; n < 2; n++) for (const [name, color] of stack) {
    const s = document.createElement('span');
    s.textContent = name;
    if (color) s.style.setProperty('--c', color);
    strip.append(s);
  }
  let slide = 0, speed = 0, lastY = scrollY;
  act($('.marquee'), dt => {
    const v = (scrollY - lastY) / Math.max(dt, 0.008);
    lastY = scrollY;
    speed = lerp(speed, clamp(v, -2500, 2500), 1 - Math.exp(-dt * 6));
    const half = strip.scrollWidth / 2;
    slide = (((slide + (70 + speed * 0.5) * dt) % half) + half) % half;
    strip.style.transform = `translateX(${-slide}px) skewX(${clamp(-speed / 130, -14, 14)}deg)`;
  });

  /* ---------- Navigation, progress, scroll-linked pieces ---------- */
  const nav = $('.nav'), burger = $('.burger'), jobs = $('.jobs');
  function menu(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
  $('#menu').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });
  matchMedia('(min-width: 861px)').addEventListener('change', () => menu(false));
  let prevY = scrollY;
  function onScroll() {
    const vh = innerHeight;
    $('.progress').style.setProperty('--p', scrollY / Math.max(1, root.scrollHeight - vh));
    if (Math.abs(scrollY - prevY) > 6) {
      nav.classList.toggle('away', scrollY > prevY && scrollY > vh * 0.6 && !nav.classList.contains('open'));
      prevY = scrollY;
    }
    const j = jobs.getBoundingClientRect();
    jobs.style.setProperty('--line', moving ? clamp((vh * 0.7 - j.top) / j.height, 0, 1) : 1);
    const b = big.getBoundingClientRect();
    const lit = clamp((vh * 0.88 - b.top) / (vh * 0.45), 0, 1) * words.length;
    words.forEach((w, i) => w.classList.toggle('lit', i < lit));
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  const spy = new IntersectionObserver(es => es.forEach(e => {
    const a = $(`#menu a[href="#${e.target.id}"]`);
    if (a) a.classList.toggle('on', e.isIntersecting);
  }), { rootMargin: '-45% 0px -54% 0px' });
  $$('main section').forEach(s => spy.observe(s));

  /* ---------- Project tiles ---------- */
  const fill = (s, c) => { s.ctx.fillStyle = c; s.ctx.fillRect(0, 0, s.w, s.h); };
  const disc = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };

  const demos = {
    pong(s) {
      let b, you = 0.5, ai = 0.5, score = [0, 0], flash = 0;
      const serve = dir => { b = { x: 0.5, y: 0.5, vx: 0.55 * dir, vy: rand(-0.4, 0.4) }; };
      serve(1);
      return dt => {
        const { ctx: g, w, h } = s, ph = 0.24, pw = 12, m = 26, r = 9;
        you = s.over ? lerp(you, s.py / h, 1 - Math.exp(-dt * 18)) : lerp(you, b.vx < 0 ? b.y : 0.5, 1 - Math.exp(-dt * 5));
        ai = lerp(ai, b.vx > 0 ? b.y : 0.5, 1 - Math.exp(-dt * 4.2));
        you = clamp(you, ph / 2, 1 - ph / 2); ai = clamp(ai, ph / 2, 1 - ph / 2);
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.y < r / h) { b.y = r / h; b.vy = Math.abs(b.vy); }
        if (b.y > 1 - r / h) { b.y = 1 - r / h; b.vy = -Math.abs(b.vy); }
        const L = (m + pw + r) / w, R = 1 - L;
        const hit = (p, dir) => { b.vx = dir * Math.min(Math.abs(b.vx) * 1.06, 1.1); b.vy = (b.y - p) * 4.5 + rand(-0.12, 0.12); flash = 1; };
        if (b.vx < 0 && b.x < L && b.x > L - 0.05 && Math.abs(b.y - you) < ph / 2 + 0.03) { b.x = L; hit(you, 1); }
        if (b.vx > 0 && b.x > R && b.x < R + 0.05 && Math.abs(b.y - ai) < ph / 2 + 0.03) { b.x = R; hit(ai, -1); }
        if (b.x < -0.05) { score[1]++; serve(1); }
        if (b.x > 1.05) { score[0]++; serve(-1); }
        flash = Math.max(0, flash - dt * 3);
        fill(s, W);
        g.fillStyle = '#dcdcdc'; g.font = face(h * 0.34, 900); g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(score[0] % 10, w * 0.3, h * 0.52); g.fillText(score[1] % 10, w * 0.7, h * 0.52);
        g.fillStyle = K;
        for (let y = 8; y < h; y += 26) g.fillRect(w / 2 - 2, y, 4, 13);
        g.fillRect(m, (you - ph / 2) * h, pw, ph * h);
        g.fillRect(w - m - pw, (ai - ph / 2) * h, pw, ph * h);
        g.fillStyle = HTML; disc(g, b.x * w, b.y * h, r + flash * 5);
      };
    },

    todo(s) {
      const items = ['Plan the feature', 'Build it', 'Test it', 'Ship it'].map(t => ({ t, done: false, p: 0 }));
      let wait = 1;
      s.canvas.addEventListener('click', () => { const i = items[Math.floor(s.py / s.h * items.length)]; if (i) { i.done = !i.done; wait = 2.5; } });
      return dt => {
        const { ctx: g, w, h } = s;
        if ((wait -= dt) < 0) { const n = items.find(i => !i.done); n ? n.done = true : items.forEach(i => { i.done = false; }); wait = n ? 1.1 : 1.4; }
        fill(s, '#191919');
        const row = h / items.length, box = Math.min(row * 0.44, 32), size = Math.min(row * 0.34, w * 0.07, 26);
        g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = face(size, 600); g.lineCap = 'square';
        items.forEach((it, i) => {
          it.p = lerp(it.p, it.done ? 1 : 0, 1 - Math.exp(-dt * 9));
          const y = row * (i + 0.5), x = w * 0.08;
          g.lineWidth = 3; g.strokeStyle = W; g.strokeRect(x, y - box / 2, box, box);
          g.fillStyle = JS; const f = box * it.p; g.fillRect(x + (box - f) / 2, y - f / 2, f, f);
          if (it.p > 0.5) { g.strokeStyle = K; g.lineWidth = 4; g.beginPath(); g.moveTo(x + box * 0.25, y); g.lineTo(x + box * 0.44, y + box * 0.2); g.lineTo(x + box * 0.77, y - box * 0.22); g.stroke(); }
          const tx = x + box + 18;
          g.globalAlpha = 1 - it.p * 0.5; g.fillStyle = W; g.fillText(it.t, tx, y + 1);
          g.fillRect(tx, y, g.measureText(it.t).width * it.p, 3); g.globalAlpha = 1;
        });
      };
    },

    weather(s) {
      const drops = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), v: rand(0.9, 1.5) }));
      let mode = 0, wait = 3, cloud = 0, rain = 0, t = 0;
      s.canvas.addEventListener('click', () => { mode = (mode + 1) % 3; wait = 5; });
      return dt => {
        const { ctx: g, w, h } = s; t += dt;
        if ((wait -= dt) < 0) { mode = (mode + 1) % 3; wait = 3; }
        const e = 1 - Math.exp(-dt * 3);
        cloud = lerp(cloud, mode ? 1 : 0, e); rain = lerp(rain, mode === 2 ? 1 : 0, e);
        fill(s, W);
        const u = Math.min(w, h), cx = w * 0.5, cy = h * 0.44;
        g.save(); g.translate(cx + cloud * u * 0.17, cy - cloud * u * 0.13); g.rotate(t * 0.4);
        g.fillStyle = JS; disc(g, 0, 0, u * 0.18);
        for (let i = 0; i < 12; i++) { g.rotate(TAU / 12); g.fillRect(-3, u * 0.23, 6, u * (0.06 + 0.02 * Math.sin(t * 4 + i))); }
        g.restore();
        g.strokeStyle = CSS_; g.lineWidth = 3; g.globalAlpha = rain; g.beginPath();
        for (const d of drops) {
          d.y = (d.y + d.v * dt) % 1;
          const x = cx + (d.x - 0.5) * u * 0.7 - d.y * 14, y = cy + u * 0.12 + d.y * (h - cy);
          g.moveTo(x, y); g.lineTo(x - 4, y + 15);
        }
        g.stroke(); g.globalAlpha = 1;
        const x = cx - (1 - cloud) * (w * 0.5 + u * 0.5) + Math.sin(t) * 5;
        g.fillStyle = K;
        for (const [a, b, r] of [[-0.24, 0.05, 0.12], [-0.08, -0.05, 0.17], [0.13, -0.01, 0.14], [0.27, 0.07, 0.1]]) disc(g, x + a * u, cy + b * u, r * u);
        g.fillRect(x - 0.24 * u, cy + 0.03 * u, 0.51 * u, 0.14 * u);
      };
    },

    path(s) {
      let cols, rows, cell, walls, from, queue, trail, goal, phase, acc, step;
      function reset() {
        cell = Math.max(16, s.w / 30); cols = Math.floor(s.w / cell); rows = Math.floor(s.h / cell);
        const n = cols * rows, start = Math.floor(rows / 2) * cols + 1;
        goal = Math.floor(rows / 2) * cols + cols - 2;
        do { // redraw the walls until the goal can be reached
          walls = Array.from({ length: n }, (_, i) => i !== start && i !== goal && Math.random() < 0.3);
          const seen = new Set([start]), q = [start];
          for (const c of q) for (const m of near(c)) if (!seen.has(m)) { seen.add(m); q.push(m); }
          if (seen.has(goal)) break;
        } while (true);
        from = new Map([[start, -1]]); queue = [start]; trail = []; phase = 0; acc = 0; step = 0;
      }
      function near(c) {
        const x = c % cols, out = [];
        if (x > 0) out.push(c - 1); if (x < cols - 1) out.push(c + 1);
        if (c >= cols) out.push(c - cols); if (c < cols * (rows - 1)) out.push(c + cols);
        return out.filter(i => !walls[i]);
      }
      s.canvas.addEventListener('click', reset);
      s.resized = reset;
      return dt => {
        if (!walls) reset();
        const { ctx: g, w, h } = s;
        acc += dt;
        if (phase === 0) while (acc > 0.012 && phase === 0) {
          acc -= 0.012;
          const c = queue.shift();
          for (const m of near(c)) if (!from.has(m)) {
            from.set(m, c); queue.push(m);
            if (m === goal) { for (let p = m; p !== -1; p = from.get(p)) trail.unshift(p); phase = 1; acc = 0; break; }
          }
        } else { step = Math.min(trail.length, Math.floor(acc / 0.03)); if (acc > trail.length * 0.03 + 2) reset(); }
        fill(s, '#191919');
        const ox = (w - cols * cell) / 2, oy = (h - rows * cell) / 2;
        const sq = (i, gap) => g.fillRect(ox + (i % cols) * cell + gap, oy + Math.floor(i / cols) * cell + gap, cell - gap * 2, cell - gap * 2);
        g.fillStyle = W; walls.forEach((v, i) => { if (v) sq(i, 1); });
        g.fillStyle = '#484848'; for (const i of from.keys()) sq(i, cell * 0.3);
        g.fillStyle = CSS_; for (let i = 0; i < step; i++) sq(trail[i], 1);
        g.fillStyle = JS; sq(goal, 1); g.fillStyle = HTML; sq(trail[0] ?? Math.floor(rows / 2) * cols + 1, 1);
      };
    },

    typing(s) {
      const text = 'The quick brown fox jumps over the lazy dog.';
      let n = 0, wait = 0.6, time = 0;
      return dt => {
        const { ctx: g, w, h } = s;
        wait -= dt; if (n < text.length) time += dt;
        if (wait < 0) { if (n >= text.length) { n = 0; time = 0; wait = 0.5; } else { n++; wait = n === text.length ? 2.2 : rand(0.04, 0.17); } }
        fill(s, W);
        const size = clamp(w * 0.075, 22, 52), pad = w * 0.06;
        g.font = face(size, 750); g.textAlign = 'left'; g.textBaseline = 'alphabetic';
        const rows = [[]]; let x = pad, i = 0;
        for (const word of text.split(' ')) {
          const ww = g.measureText(word + ' ').width;
          if (x + ww > w - pad) { rows.push([]); x = pad; }
          for (const ch of word + ' ') { rows.at(-1).push({ ch, x, i: i++ }); x += g.measureText(ch).width; }
        }
        const lh = size * 1.3; let y = h * 0.44 - (rows.length - 1) * lh / 2 + size * 0.35;
        for (const r of rows) {
          for (const c of r) {
            if (c.i === n) { g.fillStyle = HTML; g.fillRect(c.x - 2, y - size * 0.85, 4, size * 1.1); }
            g.fillStyle = c.i < n ? K : '#bdbdbd'; g.fillText(c.ch, c.x, y);
          }
          y += lh;
        }
        const wpm = time > 0.8 ? Math.round(n / 5 / (time / 60)) : 0;
        g.font = face(18, 600); g.fillStyle = K; g.fillText(`${wpm} words per minute`, pad, h - 26);
        g.fillStyle = HTML; g.fillRect(0, h - 6, w * n / text.length, 6);
      };
    },

    face(s) {
      let t = 0;
      s.canvas.addEventListener('click', () => { t = 0; });
      return dt => {
        const { ctx: g, w, h } = s; t = (t + dt) % 7;
        fill(s, '#191919');
        if (!photo.naturalWidth) return;
        const k = Math.max(w / 1000, h / 800), iw = 1000 * k, ox = (w - iw) / 2, oy = 0;
        g.drawImage(photo, 0, 0, photo.naturalWidth, photo.naturalHeight, ox, oy, iw, iw * 1.25);
        const spots = [[120, 330, 150], [840, 160, 190], [480, 600, 240], [570, 340, 480]];
        const p = Math.min(t / 0.8, 3), i = Math.min(Math.floor(p), 2), f = p - i, q = f * f * (3 - 2 * f);
        const [x, y, z] = spots[i].map((v, j) => lerp(v, spots[i + 1][j], q));
        const found = t > 2.5, r = z * k / 2 * (found ? 1 + 0.015 * Math.sin(t * 6) : 1), cx = ox + x * k, cy = oy + y * k, a = r * 0.4;
        g.strokeStyle = found ? JS : W; g.lineWidth = 5;
        for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          g.beginPath(); g.moveTo(cx + dx * r, cy + dy * (r - a)); g.lineTo(cx + dx * r, cy + dy * r); g.lineTo(cx + dx * (r - a), cy + dy * r); g.stroke();
        }
        if (found) {
          g.font = face(16, 700); g.textAlign = 'left'; g.textBaseline = 'middle';
          const ty = Math.min(cy + r + 6, h - 34);
          g.fillStyle = JS; g.fillRect(cx - r - 2, ty, 104, 30); g.fillStyle = K; g.fillText('Face found', cx - r + 8, ty + 16);
        }
      };
    },

    hangman(s) {
      const pool = ['PENGUIN', 'VOLCANO', 'PANCAKE', 'GALAXY', 'TROMBONE', 'CACTUS', 'PIRATE', 'WAFFLE', 'JIGSAW', 'LANTERN', 'OCTOPUS', 'TORNADO',
        'BISCUIT', 'COMPASS', 'DOLPHIN', 'FIREWORK', 'GOBLIN', 'HAMMOCK', 'KETCHUP', 'MEERKAT', 'NOODLE', 'PUZZLE', 'SAXOPHONE', 'WIZARD'];
      let word, hits, miss, guesses, wait;
      const reset = () => {
        const others = pool.filter(w => w !== word); // never the same word twice in a row
        word = others[Math.floor(Math.random() * others.length)]; hits = new Set(); miss = [];
        const right = [...new Set(word)], wrong = [...'AEIOULMRSTK'].filter(c => !word.includes(c)).sort(() => Math.random() - 0.5).slice(0, 4);
        guesses = [...right, ...wrong].sort(() => Math.random() - 0.5); wait = 0.9;
      };
      reset();
      s.canvas.addEventListener('click', () => { wait = 0; });
      return dt => {
        const { ctx: g, w, h } = s;
        if ((wait -= dt) < 0) {
          const c = guesses.shift();
          if (!c || [...word].every(l => hits.has(l))) reset();
          else { word.includes(c) ? hits.add(c) : miss.push(c); wait = [...word].every(l => hits.has(l)) ? 2.2 : 0.75; }
        }
        fill(s, W);
        const u = h * 0.56, x = w * 0.5 - u * 0.35, y = h * 0.07;
        g.strokeStyle = K; g.lineWidth = 5; g.lineCap = 'square';
        g.beginPath(); g.moveTo(x - u * 0.2, y + u); g.lineTo(x + u * 0.25, y + u); g.moveTo(x, y + u); g.lineTo(x, y + 3); g.lineTo(x + u * 0.55, y + 3); g.lineTo(x + u * 0.55, y + u * 0.14); g.stroke();
        const hx = x + u * 0.55, parts = [
          () => g.arc(hx, y + u * 0.25, u * 0.1, 0, TAU),
          () => { g.moveTo(hx, y + u * 0.36); g.lineTo(hx, y + u * 0.64); },
          () => { g.moveTo(hx - u * 0.14, y + u * 0.54); g.lineTo(hx, y + u * 0.42); g.lineTo(hx + u * 0.14, y + u * 0.54); },
          () => { g.moveTo(hx - u * 0.12, y + u * 0.84); g.lineTo(hx, y + u * 0.64); g.lineTo(hx + u * 0.12, y + u * 0.84); },
        ];
        g.strokeStyle = HTML; miss.forEach((_, i) => { g.beginPath(); parts[i]?.(); g.stroke(); });
        const cw = Math.min(w * 0.86 / word.length, 46), sx = (w - cw * word.length) / 2, by = h * 0.88;
        g.font = face(cw * 0.75, 800); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = K;
        [...word].forEach((c, i) => { g.fillRect(sx + i * cw + 4, by, cw - 8, 4); if (hits.has(c)) g.fillText(c, sx + (i + 0.5) * cw, by - 8); });
      };
    },

    site(s) {
      let t = 0;
      return dt => {
        const { ctx: g, w, h } = s; t += dt * (s.over ? 0.7 : 0.3);
        // A browser window whose picture is the same browser window, forever.
        const S = 0.36, z = t % 1;
        const fx = w * 0.64, fy = h * 0.62;
        fill(s, '#191919');
        for (let n = -1; n < 5; n++) {
          const k = S ** (n - z);
          g.save(); g.translate(fx, fy); g.scale(k, k); g.translate(-fx, -fy);
          g.fillStyle = K; g.fillRect(-5, -5, w + 10, h + 10); g.fillStyle = W; g.fillRect(0, 0, w, h);
          g.fillStyle = K; g.fillRect(0, 0, w, h * 0.12);
          [HTML, CSS_, JS].forEach((c, i) => { g.fillStyle = c; disc(g, w * 0.05 + i * h * 0.075, h * 0.06, h * 0.022); });
          g.fillStyle = K; g.fillRect(w * 0.06, h * 0.22, w * 0.34, h * 0.12); g.fillRect(w * 0.06, h * 0.38, w * 0.24, h * 0.12);
          g.fillStyle = '#c4c4c4'; for (let i = 0; i < 4; i++) g.fillRect(w * 0.06, h * (0.6 + i * 0.07), w * (0.28 - i * 0.03), h * 0.03);
          g.restore();
        }
      };
    },
  };

  const projects = [
    ['Pong Game vs. AI', 'Pong-VS-AI', 'pong', HTML, true, 'Animated pong match. Move over the court to control the left paddle.'],
    ['To-Do Web Application', 'TodoApp', 'todo', JS, false, 'Animated checklist. Click a row to check it.'],
    ['Weather Application with React', 'WeatherApp', 'weather', CSS_, false, 'Animated sun, cloud and rain. Click to change the weather.'],
    ['Path Finder', 'Path-finder', 'path', JS, true, 'Animated search finding the shortest route through a maze. Click for a new maze.'],
    ['Typing Speed Test', 'Type-Speed-Test', 'typing', HTML, true, 'Animated sentence being typed with a words per minute count.'],
    ['Face Detector', 'FaceDetection', 'face', JS, false, 'A detection frame searching a photo and settling on the face.'],
    ['Hangman Game', 'Hangman', 'hangman', HTML, false, 'Animated hangman game. Click for the next guess.'],
    ['Portfolio Website', 'Portfolio-Website', 'site', CSS_, true, 'A browser window that zooms endlessly into itself.'],
  ];
  for (const [name, repo, demo, color, wide, label] of projects) {
    const tile = document.createElement('article');
    tile.className = 'tile' + (wide ? ' wide' : '');
    tile.style.setProperty('--c', color);
    if (color === CSS_) tile.style.setProperty('--ct', W);
    const canvas = document.createElement('canvas');
    canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', label);
    const a = document.createElement('a');
    a.href = `https://github.com/MilesBerg/${repo}`; a.target = '_blank'; a.rel = 'noopener';
    const h = document.createElement('h3'); h.textContent = name;
    const go = document.createElement('span'); go.textContent = 'View code';
    a.append(h, go); tile.append(canvas, a); $('.tiles').append(tile);
    let tick;
    const s = surface(canvas, () => {
      s.resized?.();
      // With motion off, show a scene from the middle of the animation.
      if (!moving) for (let i = 0; i < 160; i++) tick(1 / 60);
    });
    tick = demos[demo](s);
    act(canvas, tick);
  }

  /* ---------- Seizmo: the app's own mascot, driven by a slider and buttons ---------- */
  if (window.Seizmo) {
    const moods = [
      ['asleep', 'Asleep', 4, 'Dead chat. His arms hit the floor and he dozes off.'],
      ['calm', 'Calm', 25, 'Watching the stream. Nothing to clip yet.'],
      ['tremor', 'Tremor', 48, 'Chat is picking up. His tummy chart starts to jump.'],
      ['hyped', 'Hyped', 72, 'Chat is flying. He dances from foot to foot.'],
      ['alarm', 'Alarm', 100, 'Chat explodes. He rings like an alarm clock.'],
      ['clipped', 'Clipped', null, 'Got it. He holds up the clip and counts +1.'],
    ];
    const triggers = [
      ['chat', 'Chat spike', 'Rattles like an alarm clock while messages pile up.'],
      ['emotes', 'Emote spam', 'Parties and snaps his clips. His eyes turn into emotes.'],
      ['loud', 'Loud streamer', 'Gets blown back by the sound. His eyes are volume bars.'],
      ['voice', 'Trigger words', 'The exact chats pop up. His eyes hit record.'],
    ];
    const REACTS = 40; // below this he is too calm to show what set him off
    const slider = $('#sz-hype');
    const now = { hype: 72, trigger: 'emotes', clipped: false };
    let bot;
    const moodAt = h => h < 12 ? 'asleep' : h < 37 ? 'calm' : h < 62 ? 'tremor' : h < 82 ? 'hyped' : 'alarm';
    const button = (id, name, onClick) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = name; b.dataset.id = id;
      b.addEventListener('click', onClick);
      return b;
    };
    function show() {
      const id = now.clipped ? 'clipped' : moodAt(now.hype);
      const [, name, , text] = moods.find(m => m[0] === id);
      slider.value = now.hype;
      $('#sz-num').textContent = Math.round(now.hype);
      if ($('#sz-mood').textContent !== name) { $('#sz-mood').textContent = name; $('#sz-text').textContent = text; }
      $$('#sz-moods button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
      $$('#sz-triggers button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === now.trigger));
      $('#sz-trigger-text').textContent = triggers.find(t => t[0] === now.trigger)[2];
      bot?.set({ mood: id, hype: now.hype, trigger: now.trigger });
    }
    function build() {
      bot?.destroy();
      bot = new window.Seizmo($('#sz-bot'), { mood: moodAt(now.hype), hype: now.hype, trigger: now.trigger, still: !moving, bubbleScale: 0.8, spread: 0.78 });
      show();
    }
    const change = next => { Object.assign(now, { clipped: false }, next); show(); };
    $('#sz-moods').append(...moods.map(([id, name, hype]) => button(id, name, () => change(hype === null ? { clipped: true } : { hype }))));
    $('#sz-triggers').append(...triggers.map(([id, name]) => button(id, name, () => change({ trigger: id, hype: now.hype < REACTS ? 72 : now.hype }))));
    slider.addEventListener('input', () => change({ hype: Number(slider.value) }));
    addEventListener('motionchange', build);
    build();
  }
  $('#sz-tabs').addEventListener('click', e => {
    const tab = e.target.closest('button');
    if (!tab) return;
    $$('#sz-tabs button').forEach(b => b.setAttribute('aria-pressed', b === tab));
    const src = `img/seizmo-${tab.dataset.shot}.jpg`;
    $('#sz-frame').href = src;
    $$('#sz-frame img').forEach(img => { img.hidden = img.getAttribute('src') !== src; });
  });

  /* ---------- Skill balls: gravity, collisions, throwing, squash and stretch, 3D shading ---------- */
  {
    const names = [['JavaScript', JS, K, 1.35], ['HTML', HTML, K, 1.2], ['CSS', CSS_, W, 1.2], ['Python', K, W, 1.25], ['Java', K, W, 1.1], ['C#', W, K, 0.9], ['React', W, K, 1], ['Angular', K, W, 1], ['Django', W, K, 1], ['Node.js', K, W, 1], ['Adobe CS', W, K, 1], ['SIMPL', K, W, 0.9]];
    let balls = [], held = null;
    const s = surface($('.pit'), () => {
      const unit = Math.sqrt(s.w * s.h) * 0.083;
      balls = names.map(([t, bg, fg, k], i) => balls[i]
        ? Object.assign(balls[i], { r: unit * k, x: clamp(balls[i].x, unit, s.w - unit) })
        : { t, bg, fg, r: unit * k, x: rand(0.15, 0.85) * s.w, y: moving ? -unit * 2 * (i + 1) : rand(0.3, 0.9) * s.h, vx: rand(-80, 80), vy: 0, a: rand(-0.5, 0.5), e1: 0, e2: 0, u1: 0, u2: 0 });
      balls.forEach(print);
      if (!moving) { for (let i = 0; i < 300; i++) step(1 / 60); draw(); }
    });
    // Each ball is a jelly: a hit along the direction (nx, ny) squashes it that way, and a
    // spring brings it back past round and to rest. e1 and e2 hold the stretch and its angle.
    function dent(b, nx, ny, speed) {
      if (speed < 90) return;
      const kick = -Math.min(speed, 1400) * 0.0065;
      b.u1 += kick * (nx * nx - ny * ny); b.u2 += kick * 2 * nx * ny;
    }
    function jiggle(b, dt) {
      const sp = Math.hypot(b.vx, b.vy) || 1, long = Math.min(sp / 11000, 0.13);
      const t1 = long * (b.vx ** 2 - b.vy ** 2) / sp ** 2, t2 = long * 2 * b.vx * b.vy / sp ** 2;
      b.u1 += ((t1 - b.e1) * 520 - b.u1 * 8) * dt; b.u2 += ((t2 - b.e2) * 520 - b.u2 * 8) * dt;
      b.e1 += b.u1 * dt; b.e2 += b.u2 * dt;
      const m = Math.hypot(b.e1, b.e2);
      if (m > 0.3) { b.e1 *= 0.3 / m; b.e2 *= 0.3 / m; }
    }
    function step(dt) {
      const { w, h } = s;
      for (const b of balls) {
        if (b === held) {
          b.vx = lerp(b.vx, (s.px - b.x) * 16, 0.5); b.vy = lerp(b.vy, (s.py - b.y) * 16, 0.5);
        } else b.vy += 1500 * dt;
        b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.vx / b.r * dt * 0.6;
        jiggle(b, dt);
        if (b.x < b.r) { b.x = b.r; dent(b, 1, 0, -b.vx); b.vx = Math.abs(b.vx) * 0.78; }
        if (b.x > w - b.r) { b.x = w - b.r; dent(b, 1, 0, b.vx); b.vx = -Math.abs(b.vx) * 0.78; }
        if (b.y > h - b.r) { b.y = h - b.r; dent(b, 0, 1, b.vy); b.vy = Math.abs(b.vy) < 60 ? 0 : -Math.abs(b.vy) * 0.74; b.vx *= 0.985; }
      }
      for (let n = 0; n < 3; n++) for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
        const a = balls[i], b = balls[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, gap = a.r + b.r - d;
        if (gap <= 0) continue;
        const nx = dx / d, ny = dy / d, ma = a.r ** 2, mb = b.r ** 2, sum = ma + mb;
        a.x -= nx * gap * mb / sum; a.y -= ny * gap * mb / sum; b.x += nx * gap * ma / sum; b.y += ny * gap * ma / sum;
        const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (v < 0) { dent(a, nx, ny, -v * 0.8); dent(b, nx, ny, -v * 0.8); const f = -(v < -90 ? 1.72 : 1.2) * v / sum; a.vx -= f * mb * nx; a.vy -= f * mb * ny; b.vx += f * ma * nx; b.vy += f * ma * ny; }
      }
    }
    // The label is printed flat once, then wrapped round the ball in thin slices.
    function print(b) {
      s.ctx.font = face(100, 750);
      const size = Math.min(b.r * 0.62, b.r * 134 / s.ctx.measureText(b.t).width), c = b.label = document.createElement('canvas');
      c.width = b.r * 4; c.height = size * 3;
      const g = c.getContext('2d');
      g.scale(2, 2); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = face(size, 750); g.fillStyle = b.fg;
      g.fillText(b.t, b.r, size * 0.75 + 1);
    }
    document.fonts?.ready.then(() => { balls.forEach(print); if (!moving && balls.length) draw(); });
    // Light from the top left, drawn on a ball of radius 1 and scaled to each one.
    const glow = (x, y, r0, r1, stops, x1 = x, y1 = y) => {
      const l = s.ctx.createRadialGradient(x, y, r0, x1, y1, r1);
      stops.forEach(([at, c, o]) => l.addColorStop(at, `rgba(${c},${c},${c},${o})`));
      return l;
    };
    const shadow = glow(0, 0, 0.55, 1.2, [[0, 0, 0.3], [0.5, 0, 0.13], [1, 0, 0]]);
    const shade = glow(-0.35, -0.42, 0.15, 1.05, [[0, 0, 0], [0.5, 0, 0.04], [0.8, 0, 0.24], [1, 0, 0.52]], 0, 0);
    const light = glow(-0.36, -0.44, 0, 0.95, [[0, 255, 0.5], [0.45, 255, 0.14], [1, 255, 0]]);
    const bounce = glow(0, 0, 0.8, 1, [[0, 255, 0], [1, 255, 0.3]], -0.1, -0.12);
    const shine = glow(0, 0, 0, 1, [[0, 255, 0.95], [0.5, 255, 0.55], [1, 255, 0]]);
    const SLICES = 26;
    function draw() {
      const { ctx: g, w, h } = s;
      const disc = (fill, r = 1) => { g.fillStyle = fill; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); };
      g.clearRect(0, 0, w, h);
      for (const b of balls) { g.save(); g.translate(b.x + b.r * 0.13, b.y + b.r * 0.17); g.scale(b.r, b.r); disc(shadow, 1.2); g.restore(); }
      for (const b of balls) {
        const { r } = b, m = Math.hypot(b.e1, b.e2), q = Math.atan2(b.e2, b.e1) / 2, long = 1 + m, thin = 1 / long;
        // A squashed ball is shorter than its radius, so keep it touching the floor or wall it is on.
        const near = gap => clamp(1 - gap / (r * 0.4), 0, 1);
        const ex = r - r * Math.hypot(long * Math.cos(q), thin * Math.sin(q)), ey = r - r * Math.hypot(long * Math.sin(q), thin * Math.cos(q));
        g.save();
        g.translate(b.x + ex * (near(w - r - b.x) - near(b.x - r)), b.y + ey * near(h - r - b.y));
        g.rotate(q); g.scale(long, thin); g.rotate(-q);
        g.save(); g.scale(r, r); disc(b.bg === K ? '#1b1b1b' : b.bg); disc(shade); disc(light); g.restore();
        const turn = Math.sin(b.a) * 0.27, c = b.label, cw = c.width / SLICES, tall = c.height / 2;
        g.save(); g.rotate(turn * 1.3);
        for (let i = 0; i < SLICES; i++) {
          const f0 = (i / SLICES) * 2 - 1 + turn, f1 = f0 + 2 / SLICES;
          if (f0 < -1.5 || f1 > 1.5) continue;
          const x0 = Math.sin(f0) * r, x1 = Math.sin(f1) * r, hi = tall * (0.7 + 0.3 * Math.cos((f0 + f1) / 2));
          g.drawImage(c, i * cw, 0, cw, c.height, x0, -hi / 2, x1 - x0 + 0.35, hi);
        }
        g.restore();
        g.scale(r, r);
        g.save(); g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.clip(); disc(bounce); g.restore();
        g.translate(-0.42, -0.58); g.rotate(-0.62); g.scale(0.27, 0.14); disc(shine);
        g.restore();
      }
    }
    act(s.canvas, dt => { step(dt / 2); step(dt / 2); draw(); });
    const pick = () => balls.find(b => Math.hypot(b.x - s.px, b.y - s.py) < b.r);
    s.canvas.addEventListener('pointerdown', e => { held = pick() || null; if (held) { dent(held, 0, 1, 700); s.canvas.setPointerCapture(e.pointerId); } });
    // A touch that starts on a ball drags the ball; anywhere else still scrolls the page.
    s.canvas.addEventListener('touchstart', e => { if (held) e.preventDefault(); }, { passive: false });
    for (const n of ['pointerup', 'pointercancel']) s.canvas.addEventListener(n, () => { held = null; });
  }

  /* ---------- Things that happen once, on arrival ---------- */
  const arrive = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    arrive.unobserve(e.target);
    e.target.classList.add('in');
    const n = $('[data-count], .bars span', e.target) || (e.target.matches('.bars li') && $('span', e.target));
    if (n && moving) {
      const end = parseInt(n.textContent, 10), unit = n.textContent.replace(/\d+/, ''), t0 = performance.now();
      requestAnimationFrame(function up(now) {
        const k = clamp((now - t0) / 1400, 0, 1);
        n.textContent = Math.round(end * (1 - (1 - k) ** 3)) + unit;
        if (k < 1) requestAnimationFrame(up);
      });
    }
  }), { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  $$('h2, .tile, .bars li, .jobs li, .traits li').forEach(el => arrive.observe(el));

  /* ---------- Contact ---------- */
  const EMAIL = 'milesberg209@gmail.com';
  $('#copy').addEventListener('click', async e => {
    const label = $('span', e.currentTarget);
    let ok = false;
    try { await navigator.clipboard.writeText(EMAIL); ok = true; } catch {
      // The clipboard API needs https or localhost, so fall back on plain http.
      const t = document.createElement('textarea');
      t.value = EMAIL; t.style.position = 'fixed'; t.style.opacity = 0;
      document.body.append(t); t.select();
      ok = document.execCommand('copy'); t.remove();
    }
    label.textContent = ok ? 'Email address copied' : 'Select the address above to copy it';
    setTimeout(() => { label.textContent = 'Copy email address'; }, 2500);
  });
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(e.target);
    const body = `${d.get('message')}\n\n${d.get('name')}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(body)}`;
    $('.note').textContent = `Your email app should be open. If not, write to ${EMAIL}.`;
  });

  onScroll();
}
