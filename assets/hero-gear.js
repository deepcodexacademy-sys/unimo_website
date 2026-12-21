/* Banner gear (same artwork and scroll motion as index.html).
   Put <div id="heroGearWrap"><svg id="heroGear"></svg></div> inside a <section>
   and load this after GSAP and ScrollTrigger. */
(() => {
  const wrap = document.getElementById('heroGearWrap');
  if (!wrap) return;
  const NS = 'http://www.w3.org/2000/svg';
  const $ = (s, c = document) => c.querySelector(s);
  const P = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  function gearPath(n, ro, rr, hb = .30, ht = .17) {
    const pitch = Math.PI * 2 / n; let d = '';
    for (let i = 0; i < n; i++) {
      const a = i * pitch - Math.PI / 2;
      const p1 = P(rr, a - hb * pitch), p2 = P(ro, a - ht * pitch), p3 = P(ro, a + ht * pitch), p4 = P(rr, a + hb * pitch);
      const nx = P(rr, a + pitch - hb * pitch);
      d += `${i ? 'L' : 'M'}${p1} L${p2} L${p3} L${p4} A${rr} ${rr} 0 0 1 ${nx} `;
    }
    return d + 'Z';
  }
  const el = (n, attrs = {}, parent) => { const e = document.createElementNS(NS, n); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; };

  /* hero gear: orange ring gear w/ logo gap + blue gear */
  function buildHeroGear(svg, mono) {
    const defs = el('defs', {}, svg);
    const mask = el('mask', { id: 'gap-' + svg.id, maskUnits: 'userSpaceOnUse', x: -400, y: -400, width: 800, height: 800 }, defs);
    el('rect', { x: -400, y: -400, width: 800, height: 800, fill: '#fff' }, mask);
    // wedge from 12 o'clock clockwise to ~25deg below 3 o'clock (the logo's opening)
    const a0 = -Math.PI / 2 + .02, a1 = .45;
    el('path', { d: `M0 0 L${P(500, a0)} A500 500 0 0 1 ${P(500, a1)} Z`, fill: '#000' }, mask);
    const g = el('g', { mask: `url(#gap-${svg.id})` }, svg);
    const big = el('g', {}, g);
    el('path', { d: gearPath(8, 285, 220, .3, .2) + 'M165 0 A165 165 0 1 0 -165 0 A165 165 0 1 0 165 0 Z', 'fill-rule': 'evenodd', fill: mono || '#F96302' }, big);
    let small = null;
    if (!mono) {
      small = el('g', {}, svg);
      el('path', { d: gearPath(8, 112, 80, .3, .18), fill: '#0022EE' }, small);
      el('circle', { r: 56, fill: 'none', stroke: '#fff', 'stroke-width': 7 }, small);
      el('circle', { r: 40, fill: '#fff' }, small);
    }
    return { big, small };
  }
  const hero = buildHeroGear($('#heroGear'));
  /* registered mark, placed as on the logo artwork (top-right, in the gear opening) */
  const reg = el('g', { transform: 'translate(125 -122)' }, $('#heroGear'));
  el('circle', { r: 21, fill: 'none', stroke: '#0B1633', 'stroke-width': 3.5 }, reg);
  const regR = el('text', { x: 0, y: 11, 'text-anchor': 'middle', 'font-family': 'Arial, Helvetica, sans-serif', 'font-weight': 700, 'font-size': 31, fill: '#0B1633' }, reg);
  regR.textContent = 'R';
  /* blueprint ring around hero gear */
  const hs = $('#heroGear');
  const bp = document.createElementNS(NS, 'g'); hs.insertBefore(bp, hs.firstChild);
  const ringG = el('g', { stroke: '#0B1633', 'stroke-width': 1, fill: 'none' }, bp);
  el('circle', { r: 300, opacity: .3, 'stroke-dasharray': '2 7' }, ringG);
  for (let i = 0; i < 72; i++) {
    const a = i * Math.PI / 36, major = i % 6 === 0;
    const p1 = P(304, a), p2 = P(major ? 326 : 313, a);
    el('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], opacity: major ? .5 : .28 }, ringG);
  }
  const cross = el('g', { stroke: '#0B1633', 'stroke-width': 1, opacity: .2, 'stroke-dasharray': '4 6' }, bp);
  el('line', { x1: -340, y1: 0, x2: 340, y2: 0 }, cross);
  el('line', { x1: 0, y1: -340, x2: 0, y2: 340 }, cross);

  if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const scroll = () => ({ trigger: wrap.closest('section'), start: 'top top', end: 'bottom top', scrub: true });
  gsap.from(wrap, { scale: .7, opacity: 0, rotate: -40, duration: 1.8, ease: 'power3.out' });
  gsap.to(hero.big, { rotation: 120, svgOrigin: '0 0', ease: 'none', scrollTrigger: scroll() });
  gsap.to(hero.small, { rotation: -180, svgOrigin: '0 0', ease: 'none', scrollTrigger: scroll() });
  gsap.to(wrap, { yPercent: -12, ease: 'none', scrollTrigger: scroll() });
  gsap.to(ringG, { rotation: -70, svgOrigin: '0 0', ease: 'none', scrollTrigger: scroll() });
})();
