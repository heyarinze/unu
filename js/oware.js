// Oware, with four places' rules. Holes 0-5 are the near row, left to right; 6-11 are the far row, right to left.
window.Oware = (() => {
  const side = i => i < 6 ? 0 : 1, sum = a => a.reduce((x, y) => x + y, 0), rowSum = (b, p) => sum(b.slice(p * 6, p * 6 + 6));
  const fresh = () => ({ b: Array(12).fill(4), s: [0, 0], t: 0, over: false, quiet: 0 });

  function legal(g, rule) {
    if (g.over) return [];
    const own = [...Array(6).keys()].map(i => i + g.t * 6).filter(i => g.b[i]);
    if (rule === 'nigeria' || rule === 'barbados' || rowSum(g.b, 1 - g.t)) return own;
    // The other side has nothing: you have to give them a seed if you can.
    return own.filter(i => i % 6 + g.b[i] > 5);
  }
  // Plays hole i. Returns the new position and a list of steps to animate.
  function play(g, i, rule) {
    const n = { b: [...g.b], s: [...g.s], t: 1 - g.t, over: false, quiet: g.quiet + 1 }, me = g.t, steps = [];
    const take = (j, who) => { steps.push(['take', j, who]); n.s[who] += n.b[j]; n.b[j] = 0; n.quiet = 0 };
    if (rule === 'nigeria') {
      let j = i;
      for (let lap = 0; lap < 60; lap++) {
        let h = n.b[j]; n.b[j] = 0; steps.push(['lift', j]);
        let done = false;
        while (h--) {
          j = (j + 1) % 12; n.b[j]++; steps.push(['drop', j]);
          if (n.b[j] === 4) {
            const last = sum(n.b) + h === 8, who = h ? side(j) : me;
            take(j, who);
            if (last) { n.b.forEach((v, k) => v && take(k, who)); n.s[who] += h; done = true; break }
            if (!h) done = true;
          }
        }
        if (done || n.b[j] <= 1) break;
      }
    } else {
      let h = n.b[i], j = i; n.b[i] = 0; steps.push(['lift', i]);
      while (h) { j = (j + 1) % 12; if (j === i) continue; n.b[j]++; h--; steps.push(['drop', j]) }
      const won = [];
      for (let k = j; side(k) !== me && (n.b[k] === 2 || n.b[k] === 3); k--) { won.push(k); if (k === 0) break }
      const slam = won.length && sum(won.map(k => n.b[k])) === rowSum(n.b, 1 - me);
      if (!(slam && rule === 'ghana')) won.forEach(k => take(k, me));
      if (slam && rule === 'antigua' && rowSum(n.b, me)) n.t = me;       // keep them, then move again
    }
    settle(n, rule);
    return { g: n, steps };
  }
  function settle(n, rule) {
    if (n.s[0] > 24 || n.s[1] > 24) return void (n.over = true);
    if (n.quiet >= 80) { const left = sum(n.b); n.s[0] += left / 2; n.s[1] += left / 2; n.b.fill(0); n.over = true; return }  // going round in circles
    if (legal(n, rule).length) return;
    if (rule === 'barbados') { n.s[n.t] += sum(n.b) } else { n.s[0] += rowSum(n.b, 0); n.s[1] += rowSum(n.b, 1) }
    n.b.fill(0); n.over = true;
  }
  function best(g, rule) {
    const me = g.t;
    const look = (g, d, a, z) => {
      if (g.over || !d) return (g.s[me] - g.s[1 - me]) * (g.over ? 100 : 1);
      const mine = g.t === me; let v = mine ? -1e9 : 1e9;
      for (const i of legal(g, rule)) {
        const q = look(play(g, i, rule).g, d - 1, a, z);
        if (mine) { v = Math.max(v, q); a = Math.max(a, v) } else { v = Math.min(v, q); z = Math.min(z, v) }
        if (a >= z) break;
      }
      return v;
    };
    let top = -1e9, pick = [];
    for (const i of legal(g, rule)) { const v = look(play(g, i, rule).g, rule === 'nigeria' ? 3 : 5, -1e9, 1e9); if (v > top) { top = v; pick = [i] } else if (v === top) pick.push(i) }
    return pick[Math.floor(Math.random() * pick.length)];
  }

  const ABAPA = 'Yours is the near row. Tap one of your holes to pick up its seeds and drop them one by one, going round to the right. If your last seed makes a two or a three on the far side, you take it. The first to 25 wins.';
  const RULES = {
    ghana: ["Ghana's rules", ABAPA, 'If one move would take everything on the other side, the move stands and nothing is captured.'],
    nigeria: ["Nigeria's rules", "Yours is the near row. Tap one of your holes to pick up its seeds and drop them one by one, going round to the right. If your last seed lands where there are seeds already, scoop them all up and keep going. You're trying to make fours. When your last seed makes a four, you take it, on either side. A four made along the way goes to whoever's side it's on. When only eight seeds are left, the next four takes them all.", "You make fours here, and you keep going when you land on seeds."],
    antigua: ["Antigua's rules", ABAPA, 'If one move takes everything on the other side, you keep the seeds, then move again to give the other side something.'],
    barbados: ["Barbados's rules", ABAPA, 'If one move takes everything, you keep the seeds. But if the other side has nothing on their turn, they get every seed left on the board.']
  };
  let rule = 'ghana', two = false, sound = true, diff = false, g = fresh(), busy = false, token = 0, ac, root;
  const knock = f => {
    if (!sound) return;
    try {
      ac ||= new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime;
      o.type = 'triangle'; o.frequency.setValueAtTime(f * (1 + Math.random() * .12), t); o.frequency.exponentialRampToValueAtTime(f * .4, t + .07);
      v.gain.setValueAtTime(.22, t); v.gain.exponentialRampToValueAtTime(.001, t + .09); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + .1);
    } catch { }
  };
  const seeds = (n, key, tall) => [...Array(Math.min(n, tall ? 30 : 16))].map((_, k) => {
    const a = k * 2.4 + key * 1.7, r = k ? Math.min(29, 8 + 8.5 * Math.sqrt(k)) : (n > 1 ? 9 : 0);
    const x = tall ? 50 + Math.cos(a) * 21 : 50 + Math.cos(a) * r, y = tall ? 88 - (k % 15) * 5.4 : 56 + Math.sin(a) * r * .86;
    return `<i class="seed" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--r:${(a * 57 | 0) % 360}deg"></i>`;
  }).join('');
  const NAMES = () => two ? ['Near side', 'Far side'] : ['You', 'Computer'];
  function say() {
    const [a, b] = NAMES();
    if (g.over) return g.s[0] === g.s[1] ? "It's a draw." : g.s[0] > g.s[1] ? (two ? `${a} wins.` : 'You win!') : `${b} wins.`;
    if (g.t === 0) return two ? 'Near side to move.' : 'Your move.';
    return two ? 'Far side to move.' : 'The computer is thinking.';
  }
  function paint(hit = -1) {
    if (!root?.isConnected) return;
    const ok = busy || (g.t === 1 && !two) ? [] : legal(g, rule), [a, b] = NAMES();
    const hadFocus = document.activeElement?.dataset?.pit;
    const pit = i => `<button class="pit ${i > 5 ? 'far' : 'near'}${i === hit ? ' hit' : ''}" data-pit="${i}" style="grid-row:${i > 5 ? 1 : 2};grid-column:${i > 5 ? 13 - i : i + 2}" ${ok.includes(i) ? '' : 'disabled'} aria-label="${i > 5 ? 'Far' : 'Near'} hole ${i % 6 + 1}, ${g.b[i]} ${g.b[i] === 1 ? 'seed' : 'seeds'}">${seeds(g.b[i], i)}<b>${g.b[i]}</b></button>`;
    root.querySelector('.board').innerHTML = `<div class="store l" aria-hidden="true">${seeds(g.s[1], 1, true)}</div>${[11, 10, 9, 8, 7, 6, 0, 1, 2, 3, 4, 5].map(pit).join('')}<div class="store r" aria-hidden="true">${seeds(g.s[0], 2, true)}</div>`;
    root.querySelector('[data-far]').innerHTML = tally(b, 1); root.querySelector('[data-near]').innerHTML = tally(a, 0);
    root.querySelector('[data-say]').textContent = say();
    if (hadFocus && !busy) root.querySelector(`[data-pit="${hadFocus}"]:enabled`)?.focus();
  }
  const tally = (n, p) => `<span class="tally${g.t === p && !g.over ? ' turn' : ''}">${n}<span>${g.s[p]}</span></span>`;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function move(i) {
    if (busy || !legal(g, rule).includes(i)) return;
    const my = ++token, end = play(g, i, rule);
    busy = true;
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, gap = calm ? 0 : Math.max(60, Math.min(170, 3600 / end.steps.length));
    let hand = 0; g = { ...g, b: [...g.b], s: [...g.s] };
    if (!calm) for (const [what, j, who] of end.steps) {
      if (what === 'lift') { hand = g.b[j]; g.b[j] = 0; knock(190) }
      if (what === 'drop') { g.b[j]++; hand--; knock(420) }
      if (what === 'take') { g.s[who] += g.b[j]; g.b[j] = 0; knock(760) }
      paint(j); await wait(gap);
      if (my !== token) return;
    }
    g = end.g; busy = false; paint();
    if (!two && g.t === 1 && !g.over) {
      await wait(420); if (my !== token || !root.isConnected) return;
      move(best(g, rule));
    }
  }
  function reset() { token++; busy = false; g = fresh(); view() }
  function view() {
    root.innerHTML = `<div class="wrap"><h1>Play oware</h1><p>${RULES[rule][1]}</p>
      <div class="row" role="group" aria-label="Rules">${Object.entries(RULES).map(([k, v]) => `<button class="btn" data-rule="${k}" aria-pressed="${k === rule}">${v[0]}</button>`).join('')}</div>
      <p data-diff ${diff ? '' : 'hidden'}><b>The one rule that differs:</b> ${RULES[rule][2]}</p>
      <div class="who2" data-far></div><div class="table"><div class="board"></div></div>
      <div class="who2"><span data-say role="status" aria-live="polite"></span><span data-near></span></div>
      <div class="row" style="margin-top:22px"><button class="btn" data-do="new">New game</button><button class="btn" data-do="two" aria-pressed="${two}">Two players</button><button class="btn" data-do="diff" aria-pressed="${diff}">One rule that differs</button><button class="btn" data-do="sound" aria-pressed="${sound}">Sound</button></div></div>`;
    paint();
  }
  function mount(el) {
    root = el; token++; busy = false; view();
    if (!two && g.t === 1 && !g.over) move(best(g, rule));
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.pit) return void move(+b.dataset.pit);
      if (b.dataset.rule) { rule = b.dataset.rule; reset(); root.querySelector(`[data-rule=${rule}]`).focus() }
      const d = b.dataset.do;
      if (d === 'new') reset();
      if (d === 'two') { two = !two; reset() }
      if (d === 'sound') { sound = !sound; b.setAttribute('aria-pressed', sound); knock(420) }
      if (d === 'diff') { diff = !diff; b.setAttribute('aria-pressed', diff); root.querySelector('[data-diff]').hidden = !diff }
    };
  }
  return { mount, legal, play, best, fresh };
})();
