/* Motion entry point, loaded as <script type="module"> on every page.
   - Shared effects (headings, scroll reveals, footer dock) run everywhere.
   - Page effects live in pages/<name>.js and are only downloaded on that page,
     chosen by <body data-page="...">.
   - Reduced motion, or any failure, adds html.no-motion so all content shows
     statically (see the "motion" block in css/style.css). */
const root = document.documentElement;
const version = new URL(import.meta.url).search; /* reuse ?v= so every file is cache-busted together */

const pages = {
  home: () => import(`./pages/home.js${version}`),
  research: () => import(`./pages/research.js${version}`),
  background: () => import(`./pages/background.js${version}`),
  contact: () => import(`./pages/contact.js${version}`),
};

async function start() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('no-motion', 'motion-ready');
    return;
  }
  const { ctx } = await import(`./core.js${version}`);
  const shared = await Promise.all([
    import(`./headings.js${version}`),
    import(`./reveal.js${version}`),
    import(`./dock.js${version}`),
  ]);
  shared.forEach((module) => module.default(ctx));

  const load = pages[document.body.dataset.page];
  if (load) (await load()).default(ctx);
  root.classList.add('motion-ready');
}

start().catch((error) => {
  console.error('Motion failed, showing the static page.', error);
  root.classList.add('no-motion');
});
