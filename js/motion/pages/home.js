/* Home: hero tag, headline, highlight, tagline and portrait. */
export default function home({ $, enter, stagger, EASE }) {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  enter($('.handle', hero), { opacity: [0, 1], transform: ['translateX(-16px)', 'translateX(0)'] },
    { duration: 0.6, delay: 0.05, ease: EASE });

  enter($('h1 .w', hero), { opacity: [0, 1], transform: ['translateY(0.45em)', 'translateY(0)'] },
    { duration: 0.8, ease: EASE, delay: stagger(0.12, { startDelay: 0.15 }) });

  enter($('h1 .brush', hero), { opacity: [0, 1], transform: ['scale(1.08)', 'scale(1)'] },
    { duration: 1.1, delay: 0.9, ease: [0.3, 0.6, 0.2, 1] });

  enter($('.lead', hero), { opacity: [0, 1] }, { duration: 0.8, delay: 0.55 });

  enter($('.portrait img', hero), { opacity: [0, 1], transform: ['scale(0.94)', 'scale(1)'] },
    { duration: 0.9, delay: 0.2, ease: EASE });
}
