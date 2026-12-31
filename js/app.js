// The header, the footer, routing by #name, and the buttons that appear everywhere.
window.App = (() => {
  const { esc, byId } = Pages, main = document.getElementById('main'), bar = document.getElementById('bar');
  const NAV = [['about', 'About', 'About'], ['listen', 'Listen', 'Listen'], ['play', 'Play', 'Play'], ['compare', 'Compare', 'Compare'], ['families', 'Family Trees', 'Family'], ['historians', 'For Historians', 'Historians']];
  bar.innerHTML = `<a class="logo" href="#" aria-label="UNU, home">${LOGO}</a><input class="search" id="search" type="search" placeholder="Search the gallery" aria-label="Search the gallery" autocomplete="off"><button class="btn on back" hidden>${ICON.left} Back</button><nav class="nav" aria-label="Main">${NAV.map(([id, l, s]) => `<a href="#${id}" data-nav="${id}">${ICON[id]}<span class="lg">${l}</span><span class="sh">${s}</span></a>`).join('')}</nav><button class="moon"></button>`;
  document.getElementById('foot').innerHTML = `<div><div class="logo">${LOGO}</div><b>A Gallery of Shared Blackness</b></div><nav aria-label="Footer">${[...NAV.map(n => [n[0], n[1]]), ['looted', 'Looted Treasures'], ['pieces', 'The Pieces'], ['bibliography', 'Bibliography']].map(([id, l]) => `<a href="#${id}">${l}</a>`).join('')}</nav><p>Created by <a href="https://www.heyarinze.com/" target="_blank" rel="noopener">Arinze Obiezue</a>, with Claude, in December 2026. No experts or culture custodians have checked this yet, so every card has a confidence score and links to its sources.</p>`;
  const search = bar.querySelector('.search'), back = bar.querySelector('.back'), moon = bar.querySelector('.moon');

  let tt; const box = document.getElementById('toast');
  function toast(t) { box.textContent = t; box.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => box.classList.remove('on'), 2600) }
  const root = document.documentElement;
  const theme = () => { const d = root.dataset.theme === 'dark'; moon.innerHTML = d ? ICON.sun : ICON.moon; moon.setAttribute('aria-label', d ? 'Switch to light mode' : 'Switch to dark mode') };
  moon.onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('unu-theme', root.dataset.theme) } catch { } theme() };
  theme();

  // The larger data files load after the first screen. Pages that need them wait here.
  const loaded = {};
  const file = n => loaded[n] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = `data/${n}.js`; s.onload = ok; s.onerror = () => { loaded[n] = null; s.remove(); no(new Error(n)) }; document.body.append(s) });
  const needs = id => id.startsWith('family-') || id === 'families' ? ['families'] : id.startsWith('piece-') || id === 'pieces' || id === 'play' ? ['pieces'] : id === 'historians' ? ['historians'] : byId[id] || ['bibliography', 'listen'].includes(id) ? ['details'] : [];

  const spots = {}; let cur = null, depth = 0, going = false, turn = 0;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  async function route() {
    const id = decodeURIComponent(location.hash.slice(1)), me = ++turn, fwd = going; going = false;
    if (cur !== null) spots[cur] = lastY;
    try { await Promise.all(needs(id).map(file)) } catch { if (me === turn) main.innerHTML = '<p class="none">This page didn’t load. Check your connection and refresh.</p>'; return }
    if (me !== turn) return;
    const p = Pages.find(id), first = cur === null; cur = id;
    main.innerHTML = ''; main.onclick = null;
    p.draw(main);
    document.title = (p.title ? p.title + ' | ' : '') + 'UNU: A Gallery of Shared Blackness';
    back.hidden = !!p.home;
    bar.querySelectorAll('[data-nav]').forEach(a => a.dataset.nav === p.nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const y = fwd || first ? 0 : spots[id] || 0;
    scrollTo(0, y); lastY = y; top();
    if (!first && document.activeElement !== search) main.focus({ preventScroll: true });
    Listen.mark();
  }
  let lastY = 0;
  const top = () => document.body.classList.toggle('top', scrollY < 60);
  addEventListener('scroll', () => { if (decodeURIComponent(location.hash.slice(1)) === cur) lastY = scrollY; top() }, { passive: true });
  addEventListener('hashchange', route);
  back.onclick = () => { if (depth > 0) { depth--; history.back() } else location.hash = '' };

  let st;
  search.oninput = () => {
    clearTimeout(st); st = setTimeout(() => {
      Pages.search(search.value); file('details').then(() => search.value && Pages.search(search.value));
      if (!Pages.find(cur).home) { if (!search.value) return; going = true; depth++; location.hash = '' }
      requestAnimationFrame(() => search.value && document.querySelector('#browse')?.scrollIntoView());
    }, 180);
  };
  search.onkeydown = e => { if (e.key === 'Enter') { search.oninput(); search.blur() } };

  const url = id => location.href.split('#')[0] + '#' + id;
  const copy = u => navigator.clipboard.writeText(u).then(() => toast('Link copied'), () => toast(u));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && !e.defaultPrevented && !e.metaKey && !e.ctrlKey) {
      if ('skip' in a.dataset) { e.preventDefault(); main.focus(); return }
      const to = a.getAttribute('href');
      if (to === (location.hash || '#')) { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }) } else { going = true; depth++ }
      if (to === '#' && search.value) { search.value = ''; Pages.search('') }
    }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ear) file('details').then(() => Listen.start([byId[b.dataset.ear]]));
    if (b.dataset.share) { const c = byId[b.dataset.share]; navigator.share ? navigator.share({ title: `${c.t} | UNU`, text: c.l, url: url(c.id) }).catch(() => { }) : copy(url(c.id)) }
    if ('copy' in b.dataset) copy(url(cur));
  });
  setTimeout(route);
  setTimeout(() => file('details').catch(() => { }), 1500);
  return { esc, toast };
})();
