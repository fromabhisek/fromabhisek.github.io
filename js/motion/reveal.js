/* Scroll reveals: anything with class "reveal" fades up the first time it is seen.
   Add style="--d:N" to stagger siblings (N x 90 ms). */
export default function reveal({ $, once, enter, delayOf, EASE }) {
  once(
    $('.reveal'),
    (el) =>
      enter(
        el,
        { opacity: [0, 1], transform: ['translateY(20px)', 'translateY(0)'] },
        { duration: 0.75, ease: EASE, delay: delayOf(el) * 0.09 },
      ),
    { margin: '0px 0px -6% 0px' },
  );
}
