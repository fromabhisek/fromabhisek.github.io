# fromabhisek.github.io

Personal site of Abhisek Kar: MS by Research scholar and Project Associate II at CNERG, IIT Kharagpur, working on LLM security and reasoning-based exploits.

Live at https://fromabhisek.github.io

## What it is

A small static site: plain HTML, CSS and JavaScript, no build step, no framework. It is hosted free on GitHub Pages and updates a minute or two after every push to `main`.

The look is a light editorial style: cream background, dark green-black text, a green accent and a terracotta highlight, with a clustered-dot backdrop and "breach ring" motif that match the LinkedIn banner and profile photo.

## Pages

| Page | What is on it |
|---|---|
| `index.html` | Hero ("Securing LLM reasoning.") and an intro paragraph |
| `research.html` | The ANRF project and an interactive diagram of how a reasoning-based exploit works, why common defenses miss it, open questions, status |
| `background.html` | Experience (CNERG, CodeKart) and Education (MS, B.Tech) in one page |
| `events.html` | Conferences and events, currently IndoML 2026 (Dec 18-20, 2026) |
| `contact.html` | Email, LinkedIn, GitHub |

## How it is organised

```
index.html, research.html, ...   page content only
css/theme.css                    colours (light and dark palettes), fonts, radius, widths: restyle the whole site here
css/style.css                    layout and components, using the theme tokens
js/layout.js                     shared header, nav links and footer for every page
js/viz.js                        the interactive exploit diagram on the research page
js/motion/main.js                animation entry point (ES module): runs shared effects, then loads only the current page's file
js/motion/core.js                shared helpers handed to every module
js/motion/headings.js, reveal.js, dock.js  heading word-rise, scroll reveals, footer icon dock; used on every page
js/motion/pages/*.js             page-specific motion: home, research, background, contact
js/vendor/motion.js              Motion 15.0.2 (animate, stagger, inView), self-hosted ES module, MIT licence
assets/portrait.jpg              profile photo (also the social preview image)
assets/dots/g0..g7.svg          the dot grid split in 8 layers, used as masks (colour = --dot in theme.css)
assets/favicon.svg               tab icon
robots.txt, sitemap.xml          search engine files; add new pages to the sitemap
scripts/bump-version.sh          cache-bust helper
js/links.js                      every external link in one place (see Common edits)
```

## Common edits

- **Change colours, fonts, corner radius or page width:** edit `css/theme.css`. Nothing else hard-codes them. Exception: a new font family must also be added to the Google Fonts link in each page's `<head>`.
- **Dark mode:** the dark palette is the `:root[data-theme="dark"]` block at the end of `css/theme.css`. The toggle lives in `js/layout.js`; the choice is saved in the browser, and until a visitor chooses, the site follows their system setting. A new colour only needs a token in both palettes.
- **Add or rename a nav item:** edit `pages` in `js/links.js`. **Change the footer text or icons:** edit `js/layout.js`.
- **Change or add an external link:** edit `js/links.js` only. In HTML write `<a data-link="cnerg">text</a>` and the script fills in the URL, new-tab and `rel` attributes. The footer icons read from the same file. Load `js/links.js` before `js/layout.js` on every page.
- **Animate something:** give it class `reveal` (add `style="--d:1"` to stagger), or `data-split` on a heading for word-by-word. For anything custom, add a file in `js/motion/pages/` and list it in `main.js`. Set `<body data-page="...">` to match.
- **Test animations locally:** ES modules do not load from `file://`; run `python3 -m http.server` in the project folder and open http://localhost:8000.
- **Add an event:** copy the `<article class="card">` block in `events.html`.
- **Add a job or degree:** copy a `<li>` in the timeline in `background.html`.
- **Add a page:** copy an existing page, then add it to `pages` in `js/links.js` and a `<url>` in `sitemap.xml`.
- **After changing CSS or JS:** run `scripts/bump-version.sh`, which updates the `?v=` number in every page, since browsers cache these files for a few minutes.

## Behaviour notes

- Animations only run when the visitor has not asked for reduced motion; if the animation code fails to load, the page shows its final state after 4 seconds. With reduced motion on, content appears at once and the diagram jumps to its final state.
- The exploit diagram is illustrative and simplified. It deliberately shows no real prompts or model outputs.
- The contact page shows one email address, set in `js/links.js` (the text shown on the page is in `contact.html`; keep the two in step).

## What has been done

1. Profile work: LinkedIn headline, About, Experience, Education, Skills, banner and profile photo, designed in the same visual style.
2. Site v1: a single scrolling page with About, Research, Experience, Education and Contact, published on GitHub Pages.
3. Site v2: new hero with the portrait inside the ring graphic, scroll animations, and a dedicated research page with the interactive exploit diagram.
4. Restructure: each section became its own page, an Events page was added, a shared header and footer (`layout.js`) and a central `theme.css` were introduced, and Experience and Education were merged into Background.

## Looking ahead

Ideas, in rough order of value:

- Add publications, talks or preprints as soon as there is something to list, with a Publications section on the research page.
- Add a downloadable CV.
- Link the site from LinkedIn (Featured and the website field) and from the GitHub profile.
- Add more events, past and upcoming, and a short note on what was learned at each.
- Add project pages, for example BIMBOX.AI work, with a short write-up each.
- Add a custom domain through the GitHub Pages settings.
- Replace the portrait with a dedicated 1200x630 social preview image.
- Add a lightweight accessibility and mobile check before each larger change.
