// The cloth patterns. Each community has its own; none copies a named cloth.
window.Cloth = (() => {
  const tile = (w, inner) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="24" viewBox="0 0 ${w} 24">${inner}</svg>`)}")`;
  const r = (x, w, f, y = 0, h = 24) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
  const c = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
  let dots = r(0, 150, '#f7e04e') + r(56, 34, '#6e1a3b');
  for (let i = 0; i < 15; i++) if (i < 5 || i > 8) dots += `<ellipse cx="${i * 10 + 5}" cy="${i % 2 ? 6 : 17}" rx="2.6" ry="4" transform="rotate(28 ${i * 10 + 5} 12)" fill="#0f6b46"/>`;
  let weft = r(0, 160, '#8c2a7d');
  for (let i = 0; i < 8; i++) weft += `<path d="M${i * 20} 24l10-24 10 24z" fill="${i % 3 ? '#f3b7dd' : '#f7c52e'}"/>`;
  let steps = r(0, 150, '#6e1a3b');
  for (let i = 0; i < 5; i++) steps += r(i * 30, 10, '#ff9d5c', 0, 12) + r(i * 30 + 10, 10, '#ff9d5c', 12, 12) + c(i * 30 + 25, 12, 4, '#ffe9b8');
  const tiles = [
    tile(230, r(0, 230, '#e2447f') + r(4, 24, '#fff0bd', 3, 7) + r(4, 36, '#fff0bd', 14, 7) + r(58, 58, '#f7c52e') + r(122, 56, '#fff0bd', 3, 7) + r(122, 40, '#fff0bd', 14, 7) + r(190, 26, '#1c1631') + r(198, 9, '#f7c52e')),
    tile(210, r(0, 210, '#ffc8dc') + r(0, 16, '#3c1053') + c(16, 12, 9, '#ffd13b') + r(38, 58, '#ffd13b') + r(60, 14, '#c8301b') + r(96, 24, '#3c1053') + c(126, 12, 14, '#ffd13b') + c(190, 12, 15, '#ffd13b')),
    tile(200, r(0, 200, '#ffae5c') + c(18, -2, 11, '#0a3247') + c(18, 27, 10, '#0a6a94') + r(38, 38, '#0a3247') + c(98, -2, 11, '#0a3247') + c(98, 27, 10, '#0a6a94') + c(130, -2, 11, '#0a6a94') + c(130, 27, 10, '#0a3247') + r(154, 38, '#0a3247')),
    tile(150, dots), tile(160, weft), tile(150, steps)
  ];
  const hash = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h };
  // A strip with one length of cloth for each community that shares the card.
  const strip = (groups, id, cls) => `<div class="${cls}" aria-hidden="true">${groups.map(g => `<i style="background-image:${tiles[g].replace(/"/g, "'")};background-position:${hash(id + g) % 230}px 0"></i>`).join('')}</div>`;
  return { strip, hash };
})();
