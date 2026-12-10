/* Page headings marked data-split: the words rise in one after another. */
export default function headings({ $, enter, stagger, splitWords, EASE }) {
  $('[data-split]').forEach((heading) => {
    const words = splitWords(heading);
    enter(
      words,
      { opacity: [0, 1], transform: ['translateY(0.5em)', 'translateY(0)'] },
      { duration: 0.8, ease: EASE, delay: stagger(0.1, { startDelay: 0.15 }) },
    );
  });
}
