/* Research: the context chips pop in one after another under the intro. */
export default function research({ $, once, enter, stagger, EASE }) {
  const chips = $('.chips .chip');
  if (!chips.length) return;
  chips.forEach((chip) => { chip.style.opacity = 0; });
  once($('.chips'), () =>
    enter(chips, { opacity: [0, 1], transform: ['translateY(10px) scale(0.96)', 'translateY(0) scale(1)'] },
      { duration: 0.5, ease: EASE, delay: stagger(0.08, { startDelay: 0.35 }) }));
}
