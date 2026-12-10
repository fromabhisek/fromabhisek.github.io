/* Home: hero headline, highlight, tagline, portrait and the breach-ring graphic. */
export default function home({ $, enter, animate, stagger, EASE }) {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  enter($('.handle', hero), { opacity: [0, 1], transform: ['translateX(-16px)', 'translateX(0)'] },
    { duration: 0.6, delay: 0.05, ease: EASE });

  enter($('h1 .w', hero), { opacity: [0, 1], transform: ['translateY(0.45em)', 'translateY(0)'] },
    { duration: 0.8, ease: EASE, delay: stagger(0.12, { startDelay: 0.15 }) });

  enter($('h1 .hl', hero), { backgroundSize: ['0% 100%', '100% 100%'] },
    { duration: 0.9, delay: 0.9, ease: [0.3, 0.6, 0.2, 1] });

  enter($('.lead', hero), { opacity: [0, 1] }, { duration: 0.8, delay: 0.55 });

  enter($('.portrait img', hero), { opacity: [0, 1], transform: ['scale(0.94)', 'scale(1)'] },
    { duration: 0.9, delay: 0.2, ease: EASE });

  /* rings draw one after another */
  $('.arc', hero).forEach((arc, i) => {
    enter(arc, { strokeDashoffset: [1, 0] }, { duration: 1.6, delay: 0.3 + i * 0.25, ease: [0.4, 0.1, 0.2, 1] });
  });

  /* breach marker fades in, then the ray flows and the pulse pings forever */
  enter($('.ray, .bdot, .pulse', hero), { opacity: [0, 1] }, { duration: 0.5, delay: 1.5 });
  $('.ray', hero).forEach((ray) => animate(ray, { strokeDashoffset: [0, -18] }, { duration: 1.1, ease: 'linear', repeat: Infinity }));
  $('.pulse', hero).forEach((pulse) =>
    animate(pulse, { transform: ['scale(1)', 'scale(2.3)'], opacity: [0.55, 0] },
      { duration: 2.8, delay: 2, ease: 'easeOut', repeat: Infinity }));
}
