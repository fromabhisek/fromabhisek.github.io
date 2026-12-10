/* Footer dock: icons magnify toward the pointer, like a macOS dock, and rise in when the footer appears.
   Positions are computed from layout offsets and applied with the CSS translate and scale
   properties (which compose with the entrance animation's transform), so magnifying never
   moves the layout and the effect cannot feed back on itself. Mouse and trackpad only. */
const MAX_SCALE = 1.65; /* biggest icon, at the pointer */
const SPREAD = 42;     /* px: how far the swell reaches */
const GAP = 10;        /* must match .social gap in css */

export default function dock({ $, once, animate, stagger, EASE }) {
  const bar = document.querySelector('.social');
  if (!bar) return;
  const items = $('a, .off', bar);

  /* entrance: only opacity is committed afterwards, so it never fights the hover transforms below */
  items.forEach((el) => { el.style.opacity = 0; });
  once([bar], () => {
    const entrance = animate(items, { opacity: [0, 1], transform: ['translateY(16px) scale(0.6)', 'translateY(0) scale(1)'] },
      { duration: 0.55, ease: EASE, delay: stagger(0.06) });
    entrance.finished.then(() => {
      items.forEach((el) => { el.style.opacity = 1; });
      entrance.cancel();
    });
  });

  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  function magnify(clientX) {
    /* .social is positioned, so offsetLeft is measured from its padding edge, just inside the border */
    const barLeft = bar.getBoundingClientRect().left + bar.clientLeft;
    const rest = items.map((el) => ({ cx: barLeft + el.offsetLeft + el.offsetWidth / 2, w: el.offsetWidth }));
    const scales = rest.map(({ cx }) => 1 + (MAX_SCALE - 1) * Math.exp(-((clientX - cx) ** 2) / (2 * SPREAD ** 2)));
    const widths = rest.map(({ w }, i) => w * scales[i]);
    const restTotal = rest.reduce((sum, r) => sum + r.w, 0) + GAP * (items.length - 1);
    const total = widths.reduce((sum, w) => sum + w, 0) + GAP * (items.length - 1);
    let x = rest[0].cx - rest[0].w / 2 - (total - restTotal) / 2; /* grow outward from the centre */
    items.forEach((el, i) => {
      const cx = x + widths[i] / 2;
      el.style.translate = `${(cx - rest[i].cx).toFixed(1)}px 0`;
      el.style.scale = scales[i].toFixed(3);
      x += widths[i] + GAP;
    });
  }

  bar.addEventListener('pointermove', (e) => magnify(e.clientX));
  bar.addEventListener('pointerleave', () => items.forEach((el) => { el.style.translate = ''; el.style.scale = ''; }));
}
