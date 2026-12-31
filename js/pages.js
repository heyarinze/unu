// Every page of the site. Each function returns HTML, or fills the element it's given.
window.Pages = (() => {
  const CARDS = UNU_CARDS, byId = Object.fromEntries(CARDS.map(c => [c.id, c]));
  const TAGS = ['African', 'Caribbean', 'African American', 'Afro-Latin', 'Black European', 'Afro-Asian'];
  const CATS = ['Words', 'Food', 'Plants', 'Faith', 'Music and Dance', 'Games', 'Craft and Dress', 'Stories', 'Customs', 'Superstitions', 'People and Places', 'Looted Treasures'];
  const SCORE = { 4: 'Documented', 3: 'Likely', 2: 'Debated' };
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/ɔ/g, 'o').replace(/ɛ/g, 'e').replace(/ŋ/g, 'n');
  const link = ([t, u]) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : esc(t);
  const out = h => h.replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http');
  const img = (id, alt, eager) => `<img src="img/cards/${id}.jpg" alt="${esc(alt)}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
  const detail = id => window.UNU_DETAILS?.[id] || { b: '', c: '', s: [], r: [], v: [] };
  const picture = (c, eager) => c.m ? img(c.m, c.t, eager) : `<div class="nopic g${c.g[0]}" aria-hidden="true">${esc(c.p.find(p => p[1])?.[1] || c.t)}</div>`;
  const score = (c, why = true) => `<div class="score"><span class="dots" aria-hidden="true">${[1, 2, 3, 4].map(n => `<i${n <= c.s ? ' class="f"' : ''}></i>`).join('')}</span><b>${SCORE[c.s]}</b> <span>confidence ${c.s} of 4</span>${why && c.w ? `<span class="w">${esc(c.w)}</span>` : ''}</div>`;
  const ear = c => `<button class="ear" data-ear="${c.id}" aria-label="Listen to ${esc(c.t)}">${ICON.listen}</button>`;
  // Where each looted treasure is now: 0 still away, 1 partly home, 2 home.
  const STATUS = { 'the-iron-god': [0, 'Still in France'], 'queen-idia-s-mask': [1, 'One of them is home'], 'nosso-sagrado': [2, 'Home since 2020'], 'the-akan-drum': [0, 'Still in London'], 'kebra-nagast': [2, 'Home since 1872'], 'ne-kuko-s-nkisi': [0, 'Still in Belgium'], 'ori-olokun': [2, 'Home in Ifẹ̀'], 'a-kandake-s-gold': [0, 'Still in Germany'] };
  const home = c => STATUS[c.id] ? `<div class="home"><i class="home${STATUS[c.id][0]}"></i>${STATUS[c.id][1]}</div>` : '';
  const card = (c, h = 'h3') => `<article class="card">${ear(c)}<button class="share" data-share="${c.id}" aria-label="Share ${esc(c.t)}">${ICON.share}</button><div class="pic">${picture(c)}</div>${Cloth.strip(c.g, c.id, 'strip')}<div class="in"><div class="pills">${c.g.map(g => `<span class="pill g${g}">${TAGS[g]}</span>`).join('')}</div><${h}><a href="#${c.id}">${esc(c.t)}</a></${h}><p>${esc(c.l)}</p>${home(c)}${score(c)}</div></article>`;

  /* Home */
  const SLIDES = [
    ['cornrows', 'Ethiopia', 'shuruba', 0, 'Jamaica', 'canerows', 1, 'Hair braided flat to the head, in both places.'],
    ['mancala', 'Ghana', 'oware', 0, 'Antigua', 'warri', 1, 'The same board and seeds, and nearly the same rules.'],
    ['samba-and-tango', 'Angola', 'semba', 0, 'Brazil', 'samba', 3, "Brazil's samba may get its name from Angola's semba."],
    ['injera-kisra-and-lahoh', 'Ethiopia', 'injera', 0, 'Sudan', 'kisra', 0, 'A sour, spongy flatbread, cooked on one side.'],
    ['reggae', 'the United States', 'R&B', 2, 'Jamaica', 'reggae', 1, 'Jamaicans made their own version of R&B, and it became reggae.'],
    ['fufu', 'Nigeria', 'fufu', 0, 'Cuba', 'fufú', 3, "A starchy root or plantain, pounded until it's soft."],
    ['goober', 'Angola', 'ŋguba', 0, 'the United States', 'goober', 2, 'People in the American South call a peanut by its Angolan name.'],
    ['the-banjo', 'Haiti', 'banza', 1, 'the United States', 'banjo', 2, 'A gourd with a skin top and a long neck.'],
    ['jollof', 'Senegal', 'ceebu jën', 0, 'Nigeria', 'jollof', 0, 'Rice in one pot, with tomato.'],
    ['hip-hop', 'Jamaica', 'toasting', 1, 'the United States', 'hip-hop', 2, "DJ Kool Herc took Kingston's sound systems to the Bronx."],
    ['anansi-the-spider', 'Ghana', 'Ananse', 0, 'Jamaica', 'Anansi', 1, 'The same clever spider, in stories carried over from Ghana.'],
    ['piri-piri', 'Mozambique', 'piri-piri', 0, 'Portugal', 'piri-piri', 4, 'An African word for pepper that the Portuguese took home.'],
    ['chapati-and-roti', 'Kenya', 'chapati', 0, 'Trinidad', 'roti', 1, 'Indian workers took the same flat bread to both.']
  ];
  let spin = 0, timer;
  function wheel(el) {
    const ol = el.querySelector('ol'), n = SLIDES.length;
    ol.innerHTML = SLIDES.map(([id, a, x, g, b, y, h, t], i) => `<li data-i="${i}"><a class="slide" href="#${id}" aria-label="${esc(`In ${a}, ${x}. In ${b}, ${y}. ${t}`)}">${img(byId[id].m, '', true)}<span class="band g${g}">In ${a}<b>${esc(x)}</b></span><span class="band g${h}">In ${b}<b>${esc(y)}</b></span><p>${esc(t)}</p></a>${ear(byId[id])}</li>`).join('');
    ol.querySelectorAll('.band b').forEach(b => { const f = 176 / b.scrollWidth; if (f < 1) b.style.fontSize = 28 * f + 'px' });
    const place = () => {
      const w = el.clientWidth, narrow = w < 700;
      [...ol.children].forEach((li, i) => {
        let o = ((i - spin) % n + n) % n; if (o > n / 2) o -= n;
        const a = Math.abs(o), s = Math.sign(o), x = s * (a ? (narrow ? 172 : 178) + (a - 1) * 130 : 0), hide = a > Math.ceil(w / 280) + 1 || a > 6;
        li.style.transform = `translateX(${x}px) scale(${a ? Math.max(.7, 1 - a * .05) : 1}) rotateY(${-s * Math.min(34, a ? 24 + a * 3 : 0)}deg)`;
        li.style.transformOrigin = '50% 55%'; li.style.zIndex = 20 - a; li.style.opacity = hide ? 0 : 1; li.style.setProperty('--f', a ? Math.min(.74, .06 + a * .18) : 0);
        li.style.pointerEvents = hide ? 'none' : ''; li.inert = a > 0 && hide; li.firstChild.tabIndex = li.lastChild.tabIndex = a ? -1 : 0;
      });
    };
    const turn = d => { spin = (spin + d + n) % n; place() };
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    clearInterval(timer); const auto = () => { clearInterval(timer); if (!calm) timer = setInterval(() => el.isConnected ? document.hidden || turn(1) : clearInterval(timer), 4200) };
    ol.className = 'still'; place(); ol.offsetWidth; ol.className = ''; auto();
    el.onmouseenter = el.onfocusin = () => clearInterval(timer); el.onmouseleave = el.onfocusout = auto;
    el.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { turn(d); ol.children[spin].firstChild.focus({ preventScroll: true }) } };
    let x0 = null, moved = false;
    el.onpointerdown = e => { x0 = e.clientX; moved = false };
    el.onpointermove = e => { if (x0 !== null && Math.abs(e.clientX - x0) > 45) { turn(e.clientX < x0 ? 1 : -1); x0 = e.clientX; moved = true } };
    el.onpointerup = el.onpointercancel = el.onpointerleave = () => { x0 = null };
    el.addEventListener('click', e => {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; return }
      const d = e.target.closest('[data-turn]'), li = e.target.closest('li');
      if (d) return turn(+d.dataset.turn);
      if (li && +li.dataset.i !== spin) { e.preventDefault(); e.stopPropagation(); spin = +li.dataset.i; place() }
    }, true);
    window.onresize = () => el.isConnected && place();
  }
  // The headings in Browse, by which communities share a card.
  const GROUPS = [
    ['Africa, the Caribbean and Black America', '0,1,2', '1,2'], ['Africa and the Caribbean', '0,1'], ['Africa and Black America', '0,2'], ['Africa and Latin America', '0,3'],
    ['Africa, the Caribbean and Latin America', '0,1,3', '1,3'], ['Africa and the Americas', '0,1,2,3', '0,2,3', '1,2,3', '2,3'], ['Black Europe', 'E'], ['Africa and Asia', '0,5'], ['Across Africa', '0'], ['In one region', '1', '3']];
  const FIRST = ['hip-hop', 'cornrows', 'reggae', 'the-banjo'];
  const rank = c => (FIRST.includes(c.id) ? -9 + FIRST.indexOf(c.id) : 0) + (c.m ? 0 : 2);
  const groupOf = c => { const k = [...c.g].sort().join(); return k.includes('4') ? 'E' : k };
  const F = { q: '', g: [], cat: '', region: '', country: '', period: '', conf: '' }, shown = {};
  const any = () => F.q || F.g.length || F.cat || F.region || F.country || F.period || F.conf;
  function matches() {
    const words = fold(F.q).split(/\s+/).filter(Boolean);
    const list = CARDS.filter(c => F.g.every(g => c.g.includes(g)) && (!F.cat || c.k === F.cat) && (!F.country || c.p.some(p => p[0] === F.country)) && (!F.region || c.p.some(p => UNU_PLACES[p[0]]?.region === F.region)) && (!F.period || c.y.includes(F.period)) && (!F.conf || c.s === +F.conf));
    if (!words.length) return [...list].sort((a, b) => rank(a) - rank(b));
    return list.map(c => {
      c._a ||= fold(c.t); c._b ||= fold([c.l, c.k, ...c.p.flat()].join(' '));
      const d = window.UNU_DETAILS && (c._c ||= fold(detail(c.id).b));
      let s = 0; for (const w of words) { const v = c._a.startsWith(w) ? 12 : c._a.includes(w) ? 8 : c._b.includes(w) ? 4 : d?.includes(w) ? 1 : 0; if (!v) return null; s += v }
      return [s, c];
    }).filter(Boolean).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  }
  function results(el) {
    const list = matches();
    const block = (name, items) => {
      const n = shown[name] || (any() ? 24 : 8);
      return `<section class="group"><h2>${name} <span>${items.length}</span></h2><div class="grid">${items.slice(0, n).map(c => card(c)).join('')}</div>${items.length > n ? `<button class="btn more" data-more="${esc(name)}" data-n="${n}">Show ${Math.min(24, items.length - n)} more</button>` : ''}</section>`;
    };
    el.innerHTML = !list.length ? '<p class="none">Nothing here matches that yet. Try fewer filters, or another spelling.</p>'
      : any() ? block(F.q ? `Results for “${esc(F.q)}”` : 'What they share', list)
        : GROUPS.map(([name, ...k]) => { const x = list.filter(c => k.includes(groupOf(c))); return x.length ? block(name, x) : '' }).join('');
    Listen.mark();
  }
  const countries = [...new Set(CARDS.flatMap(c => c.p.map(p => p[0])))].filter(n => UNU_PLACES[n]).sort((a, b) => a.localeCompare(b));
  const regions = [...new Set(Object.values(UNU_PLACES).map(p => p.region))];
  const periods = ['Before 1500', '1500s', '1600s', '1700s', '1800s', '1900s', '2000s'];
  const sel = (key, name, opts) => `<select data-f="${key}" aria-label="${name}" class="${F[key] ? 'set' : ''}"><option value="">${name}</option>${opts.map(o => { const [v, t] = [].concat(o, o); return `<option value="${v}"${F[key] === v ? ' selected' : ''}>${t}</option>` }).join('')}</select>`;
  function controls(el) {
    el.innerHTML = `<div class="tabs" ${F.g.length ? 'data-any' : ''} role="group" aria-label="Communities">${TAGS.map((t, g) => `<button class="g${g}" data-g="${g}" aria-pressed="${F.g.includes(g)}"><b>${t}</b>${CARDS.filter(c => c.g.includes(g)).length} shared</button>`).join('')}</div>
      <div class="filters">${sel('cat', 'Category', CATS)}${sel('region', 'Region', regions)}${sel('country', 'Country', countries)}${sel('period', 'Period', periods)}${sel('conf', 'Confidence', [['4', 'Documented'], ['3', 'Likely'], ['2', 'Debated']])}${any() ? '<button class="btn" data-clear>Clear all</button>' : ''}</div>`;
  }
  function homePage(el) {
    el.innerHTML = `<section class="hero"><div><h1 class="logo">${LOGO}</h1><p class="tag">A Gallery of Shared Blackness</p></div><p class="intro">In Igbo and in Jamaican Patois, <i>unu</i> <span class="soft" style="white-space:nowrap">/oo-noo/</span> means "all of you". UNU is a digital gallery created as a holiday passion project by <a href="https://www.heyarinze.com/" target="_blank" rel="noopener">Arinze Obiezue</a> to document what different Black cultures around the world have in common. This is for all of you. 🖤</p></section>
      <section class="wheel" aria-label="Pairs from the gallery"><button class="arrow l" data-turn="-1" aria-label="Previous">${ICON.left}</button><ol></ol><button class="arrow r" data-turn="1" aria-label="Next">${ICON.right}</button></section>
      <section class="browse" id="browse"><h1 style="scroll-margin-top:80px">Browse</h1><div data-controls></div><div data-results></div></section>
      <nav class="doors" aria-label="More of the gallery"><a class="g1" href="#looted"><h2>Looted Treasures</h2><p>Soldiers, police, collectors and thieves took these. Each one matters both in Africa and in the diaspora.</p></a><a class="g2" href="#pieces"><h2>The Pieces</h2><p>${UNU_PIECES_COUNT} longer pages on single objects, songs, words and games, with what proof is still missing.</p></a><a class="g0" href="#compare"><h2>Weave the Common Thread</h2><p>Pick two places, and see their cloths woven together and what they share.</p></a></nav>`;
    const C = el.querySelector('[data-controls]'), R = el.querySelector('[data-results]');
    wheel(el.querySelector('.wheel')); controls(C); results(R);
    const redo = () => { for (const k in shown) delete shown[k]; controls(C); results(R) };
    el.querySelector('.browse').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.g) { const g = +b.dataset.g; F.g = F.g.includes(g) ? F.g.filter(x => x !== g) : [...F.g, g]; redo(); C.querySelector(`[data-g="${g}"]`).focus() }
      if ('clear' in b.dataset) { Object.assign(F, { q: '', g: [], cat: '', region: '', country: '', period: '', conf: '' }); document.querySelector('.search').value = ''; redo() }
      if (b.dataset.more) { const n = +b.dataset.n, name = b.dataset.more; shown[name] = n + 24; const at = scrollY, i = [...R.children].indexOf(b.closest('.group')); results(R); scrollTo(0, at); R.children[i].querySelectorAll('.card h3 a')[n]?.focus({ preventScroll: true }) }
    };
    C.onchange = e => { const k = e.target.dataset.f; if (k) { F[k] = e.target.value; redo(); C.querySelector(`[data-f=${k}]`).focus() } };
    homePage.redo = redo;
  }
  function search(q) { F.q = q.trim(); homePage.redo?.() }

  /* One card */
  const refs = (name, list, open = true) => list.length ? `<details class="refs"${open ? ' open' : ''}><summary>${name}</summary><ul>${list.map(x => `<li>${link(x)}</li>`).join('')}</ul></details>` : '';
  function cardPage(el, c) {
    const d = detail(c.id), all = new Set(c.p.map(p => p[0]));
    const like = CARDS.filter(o => o !== c).map(o => [(o.k === c.k ? 2 : 0) + new Set(o.p.map(p => p[0]).filter(x => all.has(x))).size + (o.m ? 1 : 0), o]).sort((a, b) => b[0] - a[0]).slice(0, 4).map(x => x[1]);
    el.innerHTML = `${Cloth.strip(c.g, c.id, 'cloth')}<article class="two"><div class="side"><div class="look"><div class="pic">${picture(c, true)}</div><p class="cap">${out(d.c)}</p></div><div class="place"><div data-map></div><ul class="who">${c.p.map(([n, w, g, note]) => `<li><i style="background:var(--c${UNU_PLACES[n]?.g ?? 0})"></i><div><b>${esc(n)}</b>${w ? `: <em>${esc(w)}</em>` : ''}${g ? ` <span class="soft">(${esc(g)})</span>` : ''}${note ? `<br>${esc(note)}` : ''}</div></li>`).join('')}</ul></div></div>
      <div class="tell"><div class="cross">${c.g.map(g => TAGS[g]).join(' <span>×</span> ')}</div><h1>${esc(c.t)}</h1><button class="btn on" data-ear="${c.id}">${ICON.listen} Listen</button><p class="lede">${esc(c.l)}</p><p class="body">${esc(d.b)}</p>${home(c)}${score(c)}
      <div class="row"><button class="btn on" data-share="${c.id}">Share</button><button class="btn" data-copy>Copy link</button></div>${refs('Sources', d.s)}${refs('Research Papers', d.r)}${refs('Wider Reading', d.v, false)}</div></article>
      <section class="group"><h2>More to look at</h2><div class="grid">${like.map(o => card(o)).join('')}</div></section>`;
    CardMap.draw(el.querySelector('[data-map]'), c.p.map(p => p[0]));
  }

  /* Listen */
  const chips = (list, on, key) => `<div class="row" role="group" aria-label="Filter">${list.map(t => `<button class="btn" data-${key}="${esc(t)}" aria-pressed="${t === on}">${esc(t)}</button>`).join('')}</div>`;
  let lk = 'All', ln = 30;
  const HEARD = ['jollof', 'samba-and-tango', 'fufu', ...FIRST];
  const clock = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
  const long = s => { const h = s / 3600 | 0, m = Math.round(s % 3600 / 60); return (h ? `${h} hour${h > 1 ? 's' : ''} and ` : '') + `${m} minutes` };
  function listenPage(el) {
    const hr = c => HEARD.includes(c.id) ? HEARD.indexOf(c.id) - 20 : c.m ? 0 : 1;
    const list = CARDS.filter(c => lk === 'All' || c.k === lk).sort((a, b) => hr(a) - hr(b));
    el.innerHTML = `<div class="wrap page"><h1>Listen</h1><p class="lead">Put it on and carry on with your day. It plays one after another, even while you look around the gallery.</p><p class="note">Read by the voice built into your phone or computer. It can get some names and pronunciations wrong.</p>${chips(['All', ...CATS], lk, 'k')}<div class="row" style="align-items:center;gap:14px"><button class="btn go" data-all>${ICON.go} Play all</button><span class="soft">${list.length} cards, about ${long(list.reduce((n, c) => n + Listen.secs(c), 0))}</span></div>
      <ol class="tracks">${list.slice(0, ln).map((c, i) => `<li><div class="th">${c.m ? img(c.m, '') : `<div class="g${c.g[0]}" style="height:100%"></div>`}</div><div><button data-i="${i}" data-ear="${c.id}">${esc(c.t)}</button><p>${esc(c.l)}</p></div><time>${clock(Listen.secs(c))}</time></li>`).join('')}</ol>${list.length > ln ? '<button class="btn" data-lm>Show 30 more</button>' : ''}</div>`;
    el.firstChild.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.k) { lk = b.dataset.k; ln = 30; listenPage(el); el.querySelector('[aria-pressed=true]').focus() }
      if ('all' in b.dataset) { Listen.stop(); Listen.start(list, 0) }
      if ('lm' in b.dataset) { const y = scrollY; ln += 30; listenPage(el); scrollTo(0, y) }
      if (b.dataset.i) { e.stopPropagation(); Listen.start(list, +b.dataset.i) }
    };
    Listen.mark();
  }

  /* Compare */
  let A = 'Nigeria', B = 'Haiti';
  const has = n => CARDS.filter(c => c.p.some(p => p[0] === n));
  function comparePage(el) {
    const listA = has(A), n = Object.fromEntries(countries.map(k => [k, k === A ? 0 : listA.filter(c => c.p.some(p => p[0] === k)).length]));
    if (!n[B]) B = countries.reduce((a, b) => n[b] > n[a] ? b : a);
    const both = listA.filter(c => c.p.some(p => p[0] === B)).sort((a, b) => rank(a) - rank(b));
    el.innerHTML = `<div class="wide page"><h1>Weave the Common Thread</h1><p class="lead">Compare two places. We weave their cloths together and show you what they share.</p><form class="pick"><select data-a aria-label="First place">${countries.map(k => `<option${k === A ? ' selected' : ''}>${k}</option>`).join('')}</select><b aria-hidden="true">×</b><select data-b aria-label="Second place">${countries.filter(k => n[k]).map(k => `<option value="${k}"${k === B ? ' selected' : ''}>${k} (${n[k]})</option>`).join('')}</select><button class="btn on">Weave</button></form></div>
      <canvas class="weave" role="img" aria-label="The cloths of ${A} and ${B}, woven together"></canvas><section class="group"><h2>${A} and ${B} share <span>${both.length}</span></h2><div class="grid">${both.map(c => card(c)).join('')}</div></section>`;
    const go = () => Weave.draw(el.querySelector('canvas'), { name: A, g: UNU_PLACES[A].g }, { name: B, g: UNU_PLACES[B].g });
    go();
    el.querySelector('form').onsubmit = e => { e.preventDefault(); go() };
    el.querySelector('[data-a]').onchange = e => { A = e.target.value; comparePage(el); el.querySelector('[data-a]').focus() };
    el.querySelector('[data-b]').onchange = e => { B = e.target.value; comparePage(el); el.querySelector('[data-b]').focus() };
  }

  /* Family trees */
  const KIND = {
    Music: /\b(sing\w*|sang|songs?|rapp\w*|music\w*|pianist|guitarist|drummer|trumpet\w*|saxophon\w*|bassist|composer|jazz|soul|reggae|afrobeat|gospel|band|albums?|opera|DJ|hip-hop|calypso\w*)\b/i,
    'Stage and Screen': /\b(actor|actress|acted|films?|movies?|director|directed|comedian|television|TV|theatre|broadway|dancer|played .* in|model|presenter|Oscar)\b/i,
    Sport: /\b(football\w*|basketball|NBA|WNBA|NFL|boxer|boxing|tennis|athlete|sprinter|olympi\w*|cricket\w*|baseball|captain of|world cup|runner|jockey|coach|soccer|striker|midfielder|goalkeeper|wrestler)\b/i,
    'Books and Art': /\b(writer|wrote|poet|novel\w*|books?|painter|sculptor|artist|author|playwright|poems?|photographer|essayist|journalist|historian)\b/i,
    Leaders: /\b(president|minister|activist|movement|senator|mayor|leader|led|politician|governor|civil rights|bishop|general|judge|ambassador|congress\w*|parliament|independence|MP|abolitionist|campaign\w*|first lady)\b/i,
    Royals: /\b(king|queen|prince|princess|emperor|empress|royal|duke|duchess|chief|throne|sultan|oba|asantehene)\b/i
  };
  const TOP = ['Dumisani Dlamini and Doja Cat', 'The Dumas family', 'The Marleys and Lauryn Hill', 'Louise Little and Malcolm X', 'The Ransome-Kutis', 'Rihanna and A$AP Rocky', 'The Drinkards', 'The Mbappés', 'The Shakurs'];
  const famKinds = f => f._k ||= Object.keys(KIND).filter(k => KIND[k].test(f.l + ' ' + f.p.map(p => p[2]).join(' ')));
  let fk = 'All';
  function familiesPage(el) {
    const o = f => (TOP.indexOf(f.t) + 1 || 99), list = [...UNU_FAMILIES].sort((a, b) => o(a) - o(b)).filter(f => fk === 'All' || famKinds(f).includes(fk));
    el.innerHTML = `<div class="wrap page"><h1>Family Trees</h1><p class="lead">Public figures from different Black cultures and times who were related, by blood or by marriage. Tap a family to see how.</p>${chips(['All', ...Object.keys(KIND)], fk, 'k')}<div class="fam">${list.map(f => `<article><h2>${esc(f.t)}</h2><p>${esc(f.l)}</p><a class="btn on" href="#${f.id}" aria-label="See the tree: ${esc(f.t)}">${ICON.tree} See the tree</a></article>`).join('')}</div></div>`;
    el.firstChild.onclick = e => { const k = e.target.closest('[data-k]')?.dataset.k; if (k) { fk = k; familiesPage(el); el.querySelector('[aria-pressed=true]').focus() } };
  }
  function familyPage(el, f) {
    const hue = where => { const p = Object.keys(UNU_PLACES).find(k => where.includes(k)); return p ? UNU_PLACES[p].g : 0 };
    el.innerHTML = `<div class="wrap page"><h1>${esc(f.t)}</h1><p class="lead">${esc(f.l)}</p><ol class="tree">${f.p.map(([n, w, d, r]) => `<li>${r ? `<span class="rel">${esc(r)}</span>` : ''}<div style="--h:var(--c${hue(w)})"><h2>${esc(n)}</h2><p>${w ? `<b>${esc(w)}.</b> ` : ''}${esc(d)}</p></div></li>`).join('')}</ol>${refs('Sources', f.s)}<p><a class="btn" href="#families">All families</a></p></div>`;
  }

  /* Looted treasures */
  let ls = -1;
  function lootedPage(el) {
    const all = ['queen-idia-s-mask', 'a-kandake-s-gold', 'the-akan-drum', 'kebra-nagast', 'the-iron-god', 'nosso-sagrado', 'ne-kuko-s-nkisi', 'ori-olokun'].map(i => byId[i]), n = s => all.filter(c => STATUS[c.id][0] === s).length;
    el.innerHTML = `<div class="wrap page"><h1>Looted Treasures</h1><p class="lead">Soldiers, police, collectors and thieves took these. Each one matters both in Africa and in the diaspora.</p><div class="row" role="group" aria-label="Filter">${[[-1, `All ${all.length}`], [0, `Still Away ${n(0)}`], [1, `Partly Home ${n(1)}`], [2, `Home ${n(2)}`]].map(([v, t]) => `<button class="btn" data-s="${v}" aria-pressed="${v === ls}">${t}</button>`).join('')}</div></div><div class="wide"><div class="grid">${all.filter(c => ls < 0 || STATUS[c.id][0] === ls).map(c => card(c, 'h2')).join('')}</div></div>`;
    el.firstChild.onclick = e => { const s = e.target.closest('[data-s]')?.dataset.s; if (s) { ls = +s; lootedPage(el); el.querySelector('[aria-pressed=true]').focus() } };
    Listen.mark();
  }

  /* The longer pieces */
  const pieceCard = p => `<article class="card"><div class="pic">${p.m ? img(p.m, p.t) : `<div class="nopic g${Cloth.hash(p.id) % 6}" style="padding-top:12px;font-size:24px" aria-hidden="true">${esc(p.t.split(',')[0])}</div>`}</div><div class="in"><h3><a href="#${p.id}">${esc(p.t)}</a></h3><p class="soft" style="margin:0">${esc(p.a)}</p></div></article>`;
  const PINTRO = { 'Made and taken': 'Art, cloth and metalwork, from Meroë to Alabama. Soldiers and dealers took a lot of it, so each label says who has it now.', 'Masks and festivals': "There are ancestors here, and leopards, carnival queens and Elvis. Some of these belong to closed societies, so we only say what they'd let us say.", 'Faiths and gods': 'People still practise most of these today. If a rite is private, we say so and leave it there.', 'Food and drink': 'This is about seeds, cooks and street sellers. Some of these plants crossed the ocean and kept their names.', Games: 'You play nearly all of these by sowing seeds around a board. The boards look alike, but the rules are often very different.', Words: 'Sixteen words that crossed an ocean, or are said to have.', Voices: 'People who told their own stories. Where a real recording of a person exists, the label links to it.' };
  const pieceGroup = k => `<section class="pieces"><h2>${k}</h2><p>${PINTRO[k]}</p><div class="grid">${UNU_PIECES.filter(p => p.k === k).map(pieceCard).join('')}</div></section>`;
  const piecesPage = el => { el.innerHTML = `<div class="wide page"><h1>The ${UNU_PIECES.length} Pieces Behind the Cards</h1><p class="lead">Longer pages on single objects, songs, words and games. They keep numbered sources, and say what proof is still missing.</p>${Object.keys(PINTRO).map(pieceGroup).join('')}</div>` };
  function piecePage(el, p) {
    const facts = p.f.split(/\s\|\s(?=<b>)/).filter(Boolean);
    const tie = t => t.replace(/<b>Tie to (.+?)<\/b>/, (m, n) => { const o = UNU_PIECES.find(x => esc(x.t).replace(/&#39;/g, "'") === n.replace(/&#x27;/g, "'")); return o ? `<b>Tie to <a href="#${o.id}">${n}</a></b>` : m });
    const src = p.s.split(/(?:^|\s)(?=\d{1,2}\. (?:<a|[A-Z“"'ÈÉ]))/).filter(Boolean).map(s => `<li>${out(s.replace(/^\d+\.\s*/, ''))}</li>`).join('');
    el.innerHTML = `<article class="two"><div class="side"><div class="look"><div class="pic">${p.m ? img(p.m, p.t, true) : `<div class="nopic g${Cloth.hash(p.id) % 6}" aria-hidden="true">${esc(p.t.split(',')[0])}</div>`}</div><p class="cap">${out(p.c)}</p></div></div><div class="tell"><p class="soft" style="margin-bottom:8px">${esc(p.a)}</p><h1>${esc(p.t)}</h1><p class="lede">${p.l}</p><p class="body">${out(p.b)}</p>${facts.map(f => `<p>${out(f)}</p>`).join('')}${p.x.length ? `<div class="ties"><h2 style="font-size:22px;margin:28px 0 12px">What it's tied to</h2>${p.x.map(t => `<p>${out(tie(t))}</p>`).join('')}</div>` : ''}${src ? `<details class="refs" open><summary>Sources</summary><ol style="padding-left:24px;font-size:15px">${src}</ol></details>` : ''}<p style="margin-top:20px"><a class="btn" href="#pieces">All the pieces</a></p></div></article>`;
  }
  function playPage(el) {
    el.innerHTML = `<div class="play"></div><div class="wide">${pieceGroup('Games')}</div>`;
    Oware.mount(el.firstChild);
  }

  /* For historians, and the bibliography */
  const slug = s => s.toLowerCase().replace(/ /g, '-');
  function historiansPage(el) {
    const body = ([name, rows]) => {
      let h = '', open = false, list = false;
      const shut = () => { if (list) h += '</ul>'; list = false; if (open) h += '</details>'; open = false };
      const fold = name === 'Cultural Claims';
      for (const [k, t] of rows) {
        if (k === 'h') { shut(); if (fold) { h += `<details><summary>${t}</summary>`; open = true } else h += `<h3>${t}</h3>` }
        else if (k === 'li') { if (!list) h += '<ul>'; list = true; h += `<li>${out(t)}</li>` }
        else { if (list) h += '</ul>'; list = false; h += k === 'x' ? out(t) : /^Request the data/.test(t) ? '<p><a class="btn on" style="color:var(--on)" href="https://www.heyarinze.com/" target="_blank" rel="noopener">Request the data</a></p>' : `<p>${out(t).replace(/(<b>Proof needed:<\/b>)/, '<br>$1')}</p>` }
      }
      shut();
      return `<section data-sec="${slug(name)}"><h2>${name}</h2>${h}</section>`;
    };
    el.innerHTML = `<div class="wrap page hist"><h1>For Historians</h1><p class="lead">UNU is a digital gallery, and this page is for anyone who wants to check the work in it. It has the evidence behind the labels, a few small pieces of original work, and a long list of questions that somebody could answer.</p><p style="max-width:690px">No specialist has checked any of this yet. We say "we found no earlier example" where we looked and found none. That isn't a claim to be first.</p><nav class="toc" aria-label="On this page"><a href="#bibliography">Bibliography</a>${UNU_HISTORIANS.map(s => `<a href="#historians" data-to="${slug(s[0])}">${s[0]}</a>`).join('')}</nav>${UNU_HISTORIANS.map(body).join('')}</div>`;
    el.querySelector('.toc').onclick = e => { const t = e.target.dataset.to; if (t) { e.preventDefault(); e.stopPropagation(); el.querySelector(`[data-sec="${t}"]`).scrollIntoView({ behavior: 'smooth' }) } };
  }
  let papers;
  function bibliographyPage(el) {
    if (!papers) {
      const m = new Map();
      for (const c of CARDS) { const d = detail(c.id); for (const [t, u] of [...d.r, ...d.v]) { const k = u || t; if (!m.has(k)) m.set(k, { t, u, c: [] }); if (!m.get(k).c.includes(c)) m.get(k).c.push(c) } }
      const last = t => fold(t).split(/[;(]/)[0].trim().split(/\s+/).pop() || fold(t);
      papers = [...m.values()].map(p => ({ ...p, a: last(p.t), f: fold(p.t + ' ' + p.c.map(c => c.t).join(' ')) })).sort((a, b) => a.a.localeCompare(b.a));
    }
    const cards = new Set(papers.flatMap(p => p.c)).size;
    el.innerHTML = `<div class="wrap page"><h1>Bibliography</h1><p class="lead">${papers.length} research papers on what ${cards} of the cards are about. Under each one are its cards. We matched most of them by title and summary, so read a paper before you quote it.</p><input class="search" style="width:100%;max-width:440px" type="search" id="find" aria-label="Find an author, a title or a card" placeholder="Find an author, a title or a card"><ol class="bib"></ol></div>`;
    const draw = q => { let L = ''; const x = papers.filter(p => p.f.includes(fold(q))); el.querySelector('.bib').innerHTML = x.map(p => { const l = /[a-z]/.test(p.a[0]) ? p.a[0].toUpperCase() : ''; const h = l !== L ? `<b>${L = l}</b>` : ''; return `<li>${h}${link([p.t, p.u])}<small>${p.c.map(c => `<a href="#${c.id}">${esc(c.t)}</a>`).join(', ')}</small></li>` }).join('') || '<li>Nothing matches that.</li>' };
    draw(''); el.querySelector('#find').oninput = e => draw(e.target.value);
  }

  /* About */
  const site = t => `<a href="https://www.heyarinze.com/" target="_blank" rel="noopener">${t}</a>`;
  function aboutPage(el) {
    const s = (h, b) => `<section><h2>${h}</h2><div>${b}</div></section>`;
    el.innerHTML = `<div class="wrap page about"><h1 class="big" style="font-family:var(--text);font-stretch:100%">UNU <span class="soft">/oo-noo/</span> is a digital gallery of cultural artifacts shared across Black communities around the world.</h1>
    ${s('Origin', `<div class="origin"><div><p>I'm Nigerian (Igbo, to be specific), and my maternal grandmother was Jamaican. <i>Unu</i> means "all of you" in both Igbo and Jamaican Patois, and the fact that my two ancestries share that word means something to me.</p><p>While on holiday in Hawaii, I went on a long walk with a Haitian friend (who took this photo) and we found even more that our cultures have in common, so I started wondering what else we all share (turns out, a lot).</p></div><img src="img/arinze.png" width="800" height="1047" alt="Arinze on a street in Hawaii, with palm trees and a rainbow behind"></div>`)}
    ${s('Vision', "<p>I'd love to see what a world with unified Black cultures could look like. Maybe it starts with looking at how much we have in common beyond the color of our skin. This is my first go at it.</p>")}
    ${s('The Logo', `<p>It started as a sketch in my notebook, cos if you flip the N, you get another U.</p><figure><img src="img/sketch.jpg" width="1189" height="239" alt="A pen sketch: UNU, then the letters as curves, then joined into one wave. Something along these lines."><figcaption>My sketch</figcaption></figure><figure><div class="logo" style="width:240px">${LOGO}</div><figcaption>Where we ended up</figcaption></figure>`)}
    ${s('The Broom', `<div class="origin" style="grid-template-columns:1fr 170px"><div><p>There's a Nigerian story about a dying father who gave each of his children a single broomstick to break, which they did easily. Then he gave them the whole broom, and none of them could. Chidi Oguamanam, a law professor, <a href="https://saharareporters.com/2015/01/28/abuse-broom-chidi-oguamanam" target="_blank" rel="noopener">got the story from his dad</a>.</p><p>The moral of the story is united we stand, divided we fall, and the broom is a symbol across many African cultures of "strength in unity". Hence the broom for a cursor (you'll only see it on a computer, cos phones don't have one).</p></div><img style="width:170px" src="img/broom.png" width="440" height="440" alt="A broom of palm sticks tied with red cord"></div>`)}
    ${s('Who', `<p>Created by ${site('Arinze Obiezue')}, with Claude, in December 2026. The real credit goes to the scholars and communities who've kept these cultural artifacts alive, which is why every card links to their work and every picture names who made it.</p>`)}
    ${s('Collaborators', '<p>With input from friends Alix Idrache, Lamount Evanson and Jeremiah Nnadi.</p>')}
    ${s('AI Use', `<p>I made the calls and Claude did the building. It took about 200 rounds of edits from me, by voice and text, over three days to get here.</p><div class="scroll"><table><tr><th></th><th>Arinze</th><th>Claude</th></tr>${[['Idea', "The concept, the name and who it's for.", 'Built a first version to react to.'], ['Research', 'Named each category to research, set the bar for evidence, and fact-checked.', 'Found the examples, sources, research papers and photos.'], ['Writing', 'Set guidelines around voice, diction, style and voice accessibility, then line-edited.', 'Wrote the drafts, then voiced more than 100 of the cards through my ElevenLabs MCP.'], ['Design', 'Overall creative direction, brand and UI/UX design, starting with a sketch of the logo.', 'Drew the final logo, laid out the pages and coded the site, games included.']].map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div><p>No experts or culture custodians have checked this yet, so every card has a confidence score and links to its sources for you to check yourself.</p>`)}
    ${s('Care', "<p>Some cultural artifacts are sacred and aren't ours to show, so I intentionally left out things like Ethiopia's altar tablets, the inside of Candomblé houses, and the signs only Ekpe members can read.</p>")}
    ${s('Next Steps', `<p>I'd love for historians, curators and archivists to help me validate this, and for tribal and ethnic elders with longer cultural memory to help me extend it. And if we missed something, tell us.</p><p>${site('Contribute').replace('<a', '<a class="btn on"')}</p>`)}
    ${s('Notes', `<ul style="padding-left:20px;margin:0">${["There are 768 shared cultural artifacts here, and 105 of the pieces behind them have a page of their own.", 'Nearly every card now links to at least one source besides Wikipedia. Where Wikipedia is all we found, we scored it lower and the card says so.', "Some sources are scholars, museums and dictionaries. Others are news sites, food writers, travel guides and blogs. Each card links to what we read, so you can see who's talking. Treat the scores as our best judgement.", 'We hold the Family Trees page to a stricter rule. Every tie there is in at least two places.', 'North, East, Southern and Central Africa have too few cards. Congo and Angola need the most work.', 'We count Belize and Suriname as Caribbean.', 'Some labels on the pieces still rest on Wikipedia or a fan-made encyclopedia of mancala games. Samba, tango and Bakhita rest on one or two sources each.', "We matched most of the research papers to their cards by title and summary. We haven't read them all in full.", 'Most sources were read once, through a tool that sometimes shortens pages. Check a quotation before you print it.', "Some pictures show a place or something close, and not the thing itself. The caption says what you're looking at.", 'No picture was made by AI. The patterns were drawn for this site, and none copies a named cloth.', 'The Listen buttons use the voice built into your device, which can get names wrong.'].map(t => `<li style="margin-bottom:10px">${t}</li>`).join('')}</ul>`)}</div>`;
  }

  const UNU_PIECES_COUNT = 105;
  const NAMED = { about: ['About', aboutPage], listen: ['Listen', listenPage], play: ['Play', playPage], compare: ['Compare', comparePage], families: ['Family Trees', familiesPage], historians: ['For Historians', historiansPage], bibliography: ['Bibliography', bibliographyPage], looted: ['Looted Treasures', lootedPage], pieces: ['The Pieces', piecesPage] };
  function find(id) {
    if (NAMED[id]) return { title: NAMED[id][0], draw: NAMED[id][1], nav: id === 'bibliography' ? 'historians' : id };
    if (byId[id]) return { title: byId[id].t, draw: el => cardPage(el, byId[id]), nav: '' };
    const f = window.UNU_FAMILIES?.find(x => x.id === id); if (f) return { title: f.t, draw: el => familyPage(el, f), nav: 'families' };
    const p = window.UNU_PIECES?.find(x => x.id === id); if (p) return { title: p.t, draw: el => piecePage(el, p), nav: 'pieces' };
    return { title: '', draw: homePage, nav: '', home: true };
  }
  return { find, search, byId, esc };
})();
