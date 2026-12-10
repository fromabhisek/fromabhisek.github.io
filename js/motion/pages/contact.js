/* Contact: the availability pill pops in and its dot pings; the email gets an underline drawn in. */
export default function contact({ $, once, animate, enter, EASE }) {
  const pill = document.querySelector('.open-pill');
  if (pill) {
    once([pill], () => {
      enter(pill, { opacity: [0, 1], transform: ['scale(0.85)', 'scale(1)'] }, { duration: 0.6, ease: EASE });
      $('b', pill).forEach((ping) =>
        animate(ping, { opacity: [0.55, 0], transform: ['scale(1)', 'scale(2.6)'] },
          { duration: 2.2, ease: 'easeOut', repeat: Infinity }));
    });
  }

  const mail = document.querySelector('.mail');
  if (mail) {
    once([mail], () => enter(mail, { backgroundSize: ['0% 2px', '100% 2px'] }, { duration: 0.9, delay: 0.5, ease: EASE }));
  }
}
