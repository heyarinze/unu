// The map on each card. Coastlines are Natural Earth's (public domain), fetched once as TopoJSON.
window.CardMap = (() => {
  const SRC = 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json';
  let land;
  const X = lon => (lon + 180) * 4, Y = lat => (90 - lat) * 4.4;
  function decode(t) {
    const [kx, ky] = t.transform.scale, [dx, dy] = t.transform.translate;
    const arcs = t.arcs.map(a => { let x = 0, y = 0; return a.map(p => [(x += p[0]) * kx + dx, (y += p[1]) * ky + dy]) });
    const ring = ids => ids.flatMap((i, n) => { const a = i < 0 ? [...arcs[~i]].reverse() : arcs[i]; return n ? a.slice(1) : a });
    const polys = o => o.type === 'GeometryCollection' ? o.geometries.flatMap(polys) : o.type === 'MultiPolygon' ? o.arcs : [o.arcs];
    return polys(t.objects.land).flat().map(r => ring(r).map(([x, y], i, a) => (i && Math.abs(x - a[i - 1][0]) < 180 ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1)).join('') + (ring(r).some(([x], i, a) => i && Math.abs(x - a[i - 1][0]) > 180) ? '' : 'Z')).join('');
  }
  const load = () => land ||= fetch(SRC).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(decode).catch(() => { land = null; return '' });
  function draw(el, names) {
    const P = UNU_PLACES, seen = [...new Set(names)].filter(n => P[n]);
    if (!seen.length) return el.remove();
    const pts = seen.map(n => ({ n, x: X(P[n].lon), y: Y(P[n].lat), g: P[n].g }));
    let x0 = Math.min(X(-112), ...pts.map(p => p.x - 40)), x1 = Math.max(X(62), ...pts.map(p => p.x + 110)), y0 = Y(64), y1 = Y(-38);
    const W = x1 - x0, H = y1 - y0, k = W / 700;                 // k keeps labels the same size at any zoom
    const from = pts.find(p => p.g === 0) || pts[0];
    const arcs = pts.filter(p => p !== from).map(p => {
      const d = Math.hypot(p.x - from.x, p.y - from.y);
      return `<path class="arc" style="stroke-width:${2.5 * k}" d="M${from.x} ${from.y}Q${(p.x + from.x) / 2} ${(p.y + from.y) / 2 - d * .16} ${p.x} ${p.y}"/>`;
    }).join('');
    // Put each label right, left, below or above its dot, whichever is free.
    const boxes = pts.map(p => [p.x - 7 * k, p.y - 7 * k, p.x + 7 * k, p.y + 7 * k]);
    const hit = b => b[0] < x0 || b[2] > x1 || boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
    const labels = pts.map(p => {
      const w = p.n.length * 7.6 * k, h = 15 * k, g = 11 * k;
      for (const [x, y] of [[p.x + g, p.y + 5 * k], [p.x - g - w, p.y + 5 * k], [p.x - w / 2, p.y + 21 * k], [p.x - w / 2, p.y - 12 * k]]) {
        const b = [x, y - h * .8, x + w, y + h * .2];
        if (!hit(b)) { boxes.push(b); return `<text x="${x}" y="${y}" style="font-size:${13.5 * k}px;stroke-width:${4 * k}px">${p.n}</text>` }
      }
      return '';
    }).join('');
    el.innerHTML = `<svg class="map" viewBox="${x0} ${y0} ${W} ${H}" role="img" aria-label="Map: ${seen.join(', ')}"><path class="land"/>${arcs}${pts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="${6.5 * k}" style="fill:var(--c${p.g});stroke-width:${2 * k}"><title>${p.n}</title></circle>`).join('')}${labels}</svg>`;
    load().then(d => el.querySelector('.land')?.setAttribute('d', d));
  }
  return { draw };
})();
