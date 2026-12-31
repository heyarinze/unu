// Line icons, drawn on a 24px grid, and the UNU logo.
window.ICON = (() => {
  const s = (d, x = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${d}</svg>`;
  return {
    about: s('<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7v.1"/>'),
    listen: s('<path d="M3.5 17v-4.5a8.5 8.5 0 0 1 17 0V17"/><path d="M3.5 14h3v6h-3zM17.5 14h3v6h-3z" fill="currentColor"/>'),
    play: s('<path d="M7 5h10c2.5 0 3.5 2 4 5l1 6c.3 3-3 4-4.5 1.8L15.5 15h-7l-2 2.8C5 20 1.7 19 2 16l1-6c.5-3 1.5-5 4-5z"/><path d="M8 8.5v4M6 10.5h4M15 9v.1M17.5 11.5v.1"/>'),
    compare: s('<path d="M12 3v18M7 21h10M4 6h16M5 6l-3.5 8h7zM19 6l-3.5 8h7z"/><path d="M1.5 14a3.5 3 0 0 0 7 0M15.5 14a3.5 3 0 0 0 7 0"/>'),
    families: s('<path d="M12 22V11M12 15l3-2.5M12 16l-3-2.5"/><path d="M9 18H7.5a4.5 4.5 0 0 1-1.8-8.6 6.3 6.3 0 0 1 12.6 0A4.5 4.5 0 0 1 16.5 18H15"/>'),
    historians: s('<rect x="5" y="2" width="15" height="20" rx="2"/><path d="M3 7h4M3 12h4M3 17h4M11 7h5M11 11h5M11 15h3"/>'),
    moon: s('<path d="M21 14A9.5 9.5 0 1 1 10.5 2.5 7.5 7.5 0 0 0 21 14z" fill="currentColor" stroke="none"/>'),
    sun: s('<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 1.5v1M12 21.5v1M1.5 12h1M21.5 12h1M4.5 4.5l.7.7M18.8 18.8l.7.7M4.5 19.5l.7-.7M18.8 5.2l.7-.7"/>'),
    share: s('<path d="M12 15V3M7.5 7 12 2.5 16.5 7M3 14v7h18v-7"/>'),
    left: s('<path d="m15.5 3.5-8 8.5 8 8.5"/>', 'style="stroke-width:3.5"'),
    right: s('<path d="m8.5 3.5 8 8.5-8 8.5"/>', 'style="stroke-width:3.5"'),
    go: s('<path d="M6 3.5v17l14-8.5z" fill="currentColor"/>'),
    pause: s('<path d="M7 4v16M17 4v16" stroke-width="5" stroke-linecap="butt"/>'),
    next: s('<path d="M4 4v16l11-8z" fill="currentColor"/><path d="M19 4v16"/>'),
    close: s('<path d="M5 5l14 14M19 5 5 19"/>'),
    tree: s('<path d="M9 2h6v5H9zM2 17h6v5H2zM16 17h6v5h-6z" fill="currentColor" stroke="none"/><path d="M12 7v5M5 17v-5h14v5"/>')
  };
})();
window.LOGO = '<svg viewBox="0 0 300 144" role="img" aria-label="UNU"><path fill="#f7c52e" d="M0 0h31v96a16.8 16.8 0 0 0 33.6 0V0H96v144H0z"/><path class="n" d="M102 144V0h96v144h-31.2V48a16.8 16.8 0 0 0-33.6 0v96z"/><path fill="#c8301b" d="M204 0h31v96a16.8 16.8 0 0 0 33.6 0V0H300v144h-96z"/></svg>';
