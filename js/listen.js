// Reads cards aloud, one after another, with the voice built into the visitor's device.
window.Listen = (() => {
  const syn = window.speechSynthesis, bar = document.getElementById('player');
  let queue = [], at = -1, paused = false, run = 0;
  const words = c => `${c.t}. ${c.l} ${window.UNU_DETAILS?.[c.id]?.b || ''}`;
  const secs = c => Math.round(words(c).split(/\s+/).length / 2.6);
  const now = () => at >= 0 ? queue[at] : null;
  function voice() {
    const v = syn.getVoices();
    return ['en-NG', 'en-GH', 'en-KE', 'en-ZA', 'en-GB', 'en'].map(l => v.find(x => x.lang.replace('_', '-').startsWith(l))).find(Boolean);
  }
  function mark() {
    const c = now();
    document.body.classList.toggle('playing', !!c);
    document.querySelectorAll('[data-ear]').forEach(b => { const on = c?.id === b.dataset.ear; b.classList.toggle('playing', on && !paused); b.closest('.tracks li')?.classList.toggle('now', on) });
    bar.hidden = !c;
    if (c) bar.innerHTML = `<button data-pl="toggle" aria-label="${paused ? 'Play' : 'Pause'}">${paused ? ICON.go : ICON.pause}</button><button data-pl="next" aria-label="Next card"${at + 1 < queue.length ? '' : ' disabled style="opacity:.3"'}>${ICON.next}</button><a href="#${c.id}">${App.esc(c.t)}</a><button data-pl="stop" aria-label="Stop">${ICON.close}</button>`;
  }
  function speak() {
    const c = now(), me = ++run;
    syn.cancel(); paused = false; mark();
    if (!c) return;
    // Short pieces, since some browsers go quiet part of the way through a long one.
    const bits = words(c).match(/[^.!?]+[.!?]+["”']?\s*|[^.!?]+$/g) || [], v = voice();
    bits.forEach((t, i) => {
      const u = new SpeechSynthesisUtterance(t); if (v) { u.voice = v; u.lang = v.lang } u.rate = .96;
      if (i === bits.length - 1) u.onend = () => { if (me === run) { at + 1 < queue.length ? (at++, speak()) : stop() } };
      u.onerror = e => { if (me === run && !['interrupted', 'canceled'].includes(e.error)) { stop(); App.toast("Your browser couldn't read that aloud.") } };
      syn.speak(u);
    });
  }
  function start(list, i = 0) {
    if (!syn) return App.toast("This browser can't read aloud.");
    if (now()?.id === list[i].id) return toggle();
    queue = list; at = i; speak();
  }
  function toggle() { paused = !paused; paused ? syn.pause() : syn.resume(); mark() }
  function stop() { run++; at = -1; syn?.cancel(); mark() }
  bar.addEventListener('click', e => {
    const a = e.target.closest('[data-pl]')?.dataset.pl;
    if (a === 'toggle') toggle(); if (a === 'stop') stop(); if (a === 'next' && at + 1 < queue.length) { at++; speak() }
  });
  addEventListener('pagehide', () => syn?.cancel());
  syn?.getVoices();
  return { start, stop, mark, secs, now };
})();
