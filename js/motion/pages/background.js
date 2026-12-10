/* Background: timeline rails draw down as you scroll, dots pop, photos ease in.
   The dot and line are real elements here (instead of CSS pseudo-elements) so they can animate. */
export default function background({ $, once, enter, EASE }) {
  $('.tl').forEach((list) => {
    list.classList.add('rail-js');
    const items = $(':scope > li', list);
    items.forEach((li, i) => {
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.setAttribute('aria-hidden', 'true');
      dot.style.transform = 'translateX(-50%) scale(0)';
      li.append(dot);
      if (i < items.length - 1) {
        const seg = document.createElement('span');
        seg.className = 'seg';
        seg.setAttribute('aria-hidden', 'true');
        seg.style.transform = 'translateX(-50%) scaleY(0)';
        li.append(seg);
      }
    });
    once(items, (li) => {
      enter($('.dot', li), { transform: ['translateX(-50%) scale(0)', 'translateX(-50%) scale(1)'] },
        { duration: 0.45, ease: [0.2, 1.4, 0.4, 1] });
      enter($('.seg', li), { transform: ['translateX(-50%) scaleY(0)', 'translateX(-50%) scaleY(1)'] },
        { duration: 0.8, delay: 0.2, ease: EASE });
    }, { margin: '0px 0px -10% 0px' });
  });

  const photos = $('.photos img');
  photos.forEach((img) => { img.style.opacity = 0; });
  once($('.photos figure'), (figure) =>
    enter($('img', figure), { opacity: [0, 1], transform: ['scale(1.08)', 'scale(1)'] }, { duration: 0.9, ease: EASE }));
}
