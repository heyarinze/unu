// Weaves two places' cloths together: one runs down, the other runs across, over and under.
window.Weave = (() => {
  const PAL = [['#e2447f', '#fff0bd', '#f7c52e', '#1c1631'], ['#3c1053', '#ffc8dc', '#ffd13b', '#c8301b'], ['#ffae5c', '#0a3247', '#0a6a94', '#fff0bd'], ['#0f6b46', '#f7e04e', '#6e1a3b', '#fff0bd'], ['#8c2a7d', '#f3b7dd', '#f7c52e', '#1c1631'], ['#6e1a3b', '#ff9d5c', '#ffe9b8', '#1c1631']];
  const rng = s => () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 1831565813 >>> 0) / 4294967296;
  // One long strip of cloth, w wide and h long, drawn downwards.
  function strip(name, g, w, h, n, dpr) {
    const c = document.createElement('canvas'); c.width = w * dpr; c.height = h * dpr;
    const x = c.getContext('2d'), P = PAL[g], R = rng(Cloth.hash(name) + n * 977); x.scale(dpr, dpr);
    const plan = rng(Cloth.hash(name)), kinds = [0, 0, 1, 2].map(k => k + Math.floor(plan() * 2)); // each place has its own order
    const box = (f, a, b, c, d) => { x.fillStyle = f; x.fillRect(a, b, c, d) };
    for (let y = -R() * 90, i = n; y < h; i++) {
      const k = kinds[i % 4] % 4, len = [66, 84, 58, 84][k] * (.85 + R() * .3);
      if (k === 1) { box(P[g === 1 ? 0 : 2], 0, y, w, len) }
      else if (k === 2) { box(P[3], 0, y, w, len); box(P[2], 0, y + len * .38, w, len * .24) }
      else {
        box(P[0], 0, y, w, len);
        if (g === 1) { x.fillStyle = P[1]; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + len); x.lineTo(0, y + len); x.fill(); x.fillStyle = P[2]; x.beginPath(); x.arc(w / 2, y + len / 2, w * .24, 0, 7); x.fill() }
        else if (g === 2) { x.fillStyle = P[1]; x.beginPath(); x.arc(w / 2, y, w * .36, 0, Math.PI); x.fill(); x.fillStyle = P[2]; x.beginPath(); x.arc(w / 2, y + len, w * .36, Math.PI, 0); x.fill() }
        else if (g === 3) { x.fillStyle = P[1]; for (let q = 0; q < 9; q++) { x.beginPath(); x.ellipse(w * (.2 + q % 3 * .3), y + len * (.2 + (q / 3 | 0) * .3), 4, 7, .5, 0, 7); x.fill() } }
        else if (g === 4) { x.fillStyle = P[1]; for (let q = 0; q < 3; q++) { x.beginPath(); x.moveTo(0, y + len * (q + 1) / 3); x.lineTo(w / 2, y + len * q / 3); x.lineTo(w, y + len * (q + 1) / 3); x.fill() } }
        else if (g === 5) { for (let q = 0; q < 4; q++) box(P[1], q % 2 * w / 2, y + len * q / 4, w / 2, len / 4) }
        else for (let q = 0; q < 5; q++) box(R() > .9 ? P[2] : P[1], w * (.12 + q * .165), y + 6, w * .09, (len - 14) * (.25 + R() * .75));
      }
      y += len;
    }
    return c;
  }
  let run = 0;
  function draw(cv, a, b) {
    const me = ++run, W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    const x = cv.getContext('2d'), step = W < 700 ? 47 : 67, w = step - 5, cols = Math.ceil(W / step), rows = Math.ceil(H / step);
    const down = [...Array(cols)].map((_, i) => strip(a.name, a.g, w, H, i, dpr)), across = [...Array(rows)].map((_, i) => strip(b.name, b.g, w, W, i, dpr));
    const ease = t => 1 - (1 - t) ** 3, clamp = t => Math.max(0, Math.min(1, t));
    function frame(t) {
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.fillStyle = '#1c1631'; x.fillRect(0, 0, W, H);
      const v = i => { const h = H * ease(clamp(t * 2.4 - i / cols)); h > 1 && x.drawImage(down[i], 0, 0, w * dpr, h * dpr, i * step + 3, 0, w, h) };
      const lens = across.map((_, j) => W * ease(clamp(t * 2.4 - 1 - j / rows * .4)));
      const across1 = j => { if (lens[j] < 1) return; x.save(); x.beginPath(); x.rect(0, j * step + 3, lens[j], w); x.clip(); x.transform(0, 1, 1, 0, 0, j * step + 3); x.drawImage(across[j], 0, 0, w, W); x.restore() };
      across.forEach((_, j) => across1(j));
      for (let i = 0; i < cols; i++) {                       // the downward strip goes over every other row
        x.save(); x.beginPath();
        for (let j = 0; j < rows; j++) if ((i + j) % 2 || lens[j] < Math.min(W, i * step + step) - 1) x.rect(i * step, j * step, step, step);
        x.clip(); v(i); x.restore();
      }
    }
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return frame(1);
    let t0; const tick = t => { if (me !== run || !cv.isConnected) return; t0 ??= t; const p = Math.min(1, (t - t0) / 2600); frame(p); p < 1 && requestAnimationFrame(tick) };
    frame(0); requestAnimationFrame(tick);
    setTimeout(() => { if (me === run && cv.isConnected) frame(1) }, 3000);   // in case the tab was in the background
  }
  return { draw };
})();
