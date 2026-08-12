# Portfolio Website — Claude Code Instructions

## Project overview

Personal portfolio site for Julian Zachar-Fink, a mechanical engineering student at
Aalborg University who also writes software. Hosted on GitHub + Netlify.

**Plain HTML, CSS and vanilla JS. No framework, no build step, no dependencies.**
That is a deliberate constraint, not an accident — do not introduce a bundler, a
framework, or an npm dependency without asking first.

## Design direction — "technical datasheet"

The site reads like a well-set engineering document: a CAD viewport, a spec sheet,
a drawing sheet. Not a dark-glass template. Hold this line.

- **One dominant accent.** CAD-highlight orange (`--c-accent`). Everything
  interactive is orange. Nothing else competes.
- **Teal is a status colour only** (`--c-signal`) — "Live", "Verified". Never
  decoration, never a heading.
- **Near-square corners.** Technical drawings do not have 12px radii.
- **Three typefaces, three jobs.** Instrument Serif = voice (headings, names).
  Public Sans = prose. IBM Plex Mono = *all data* — IDs, dates, semesters, tools,
  counts, labels, buttons, nav.
- **No emoji, anywhere.** Icons are inline SVG, 24×24 viewBox, `stroke-width` 1.25–2,
  `stroke="currentColor"`. The previous version used emoji as iconography and it was
  the single loudest amateur signal on the site.
- **The drawing grid** (`.sheet-grid`) replaces the old cosmic starfield: 8px minor /
  64px major, masked so it fades down the page. It should register as texture, never
  as pattern.

## Structure

```
netlify.toml            ← publish = src, security headers, NO catch-all redirect
.gitattributes          ← keeps binaries out of Git LFS (see below)
src/
  index.html            ← landing: hero title block, selected work, capabilities, CTA
  projects.html         ← all projects + "documentation in progress" backlog
  certifications.html   ← certificates
  experience.html       ← dated timeline
  contact.html          ← channels + Netlify form
  404.html              ← real 404 (uses absolute /paths)
  favicon.svg
  robots.txt
  sitemap.xml
  project/              ← one detail page per project
    drone-launch-system.html
    trash-compactor.html
    towpreg-machine.html
    plastic-sorting-machine.html
    cs50p-final.html
    portfolio-site.html
  styles/
    variables.css       ← ALL design tokens. Single source of truth.
    global.css          ← reset, drawing grid, nav, panels, buttons, tags, footer, focus, motion
    site.css            ← page components (hero, work cards, cert cards, timeline, detail pages)
    contact.css         ← contact page only
  js/
    transitions.js      ← reveal, mobile nav, image fallbacks, form state, scroll spy
  assets/
    images/
```

Stylesheets load as **separate `<link>` tags** in each page's `<head>`, in the order
`variables → global → site|contact`. Do **not** chain them with `@import` — that
serialises the downloads. Fonts likewise load via `<link>`, not `@import`, so the
`preconnect` tags actually do something.

## Commands

No build step. To preview locally:

```bash
python -m http.server 8787 --bind 127.0.0.1
```

Run it from `src/`, then open <http://127.0.0.1:8787>.

## Code standards

- **Never hardcode a colour, size, radius or duration in component CSS.** Reference a
  variable from `variables.css`. If a value is missing, add a token — don't inline it.
- Semantic HTML5: `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`, headings in
  order, one `<h1>` per page.
- Every page needs the skip link, `.sheet-grid`, and the shared nav/footer.
- Every image needs `alt`, `width`, `height`, and `loading="lazy"` (except the hero
  portrait, which is `fetchpriority="high"`).
- Missing images use `data-fallback="Label"` — `transitions.js` swaps in a drawing-style
  placeholder. Do not use inline `onerror` handlers.
- Type scales fluidly with `clamp()`. Don't add fixed px font sizes.
- **Every animation must sit behind `@media (prefers-reduced-motion: no-preference)`**,
  including `scroll-behavior: smooth`.
- Danish text gets `lang="da"` on its element.
- Mobile-first, CSS Grid and Flexbox.

## Content rules

**Do not invent or fabricate content.** No made-up project descriptions, no invented
metrics, no plausible-sounding specifications. If something is missing, leave a clearly
marked `<!-- TODO: fill in — ... -->` comment saying exactly what is needed and from
where.

A card reading "Description coming soon" costs more credibility than no card at all.
Undocumented projects belong in the **"Documentation in progress"** list on
`projects.html`, not in the main grid as an empty card.

## Adding a project

When asked *"Add a new mechanical project: [name], [description], [tools]"*:

1. Add a card inside the correct `<!-- ... PROJECT CARDS -->` block in `projects.html`,
   copying the structure of an existing card exactly.
2. Assign the next ID — `MP-nn` for mechanical, `SP-nn` for software.
3. Create a detail page at `src/project/<slug>.html` from an existing one as the
   template. Sections: Brief → Approach → Engineering → Outcome. Update the
   prev/next `.detail-nav` links on the neighbouring pages too.
4. Optionally feature it on `index.html` under "Selected work".
5. Don't touch anything else.
6. Commit: `feat: add [project name] to portfolio`

## Images and PDFs — read this before committing a binary

**Git LFS broke this repo once.** A 50 MB project PDF was committed as an LFS pointer
(from a global LFS config, not from this repo) and the object was never uploaded to
GitHub. Netlify does not fetch LFS objects at build time, so the live "Download PDF"
button served a 136-byte text file. The document is unrecoverable from git.

- `.gitattributes` now explicitly unsets the LFS filter for pdf/png/jpg/webp/ico.
- **Compress before committing.** Images: resize to no more than ~1400px on the long
  edge and save as JPEG at quality ~82. A 1.7 MB PNG became 54 KB this way with no
  visible loss. PDFs: keep to a few MB.
- If a file genuinely must be large, host it elsewhere and link out.

## Deployment

Netlify auto-deploys on every push to `main`; the live site updates in ~60 seconds.

```bash
git add . && git commit -m "[message]" && git push
```

Netlify serves `src/404.html` for unmatched paths automatically. Do not add a
catch-all `/*  →  /index.html  200` redirect — that turns every broken link into a
silent homepage with an HTTP 200.

## How I want you to work

- **Ask before destructive or irreversible changes** — deleting files, rewriting
  working features, anything touching live data.
- Make the smallest change that solves the problem. Don't refactor unrelated code.
- When a request is ambiguous, ask one sharp question rather than guessing.
- Explain *what* changed and *why* in a couple of lines. Skip the essay.
- Don't mark work done if something is broken.

## Live site

**https://julianzacharfink.com** — also served, unredirected, at
`julianzacharfink.netlify.app`. Every page carries a `rel=canonical` pointing at the
apex domain in its `.html` form, matching the site's internal links, because both
hosts and both URL forms return 200. `sitemap.xml` and `robots.txt` are generated
against that same origin; regenerate them if the domain ever changes.

## Outstanding TODOs

Search the repo for `TODO: fill in` — each one names what is needed. Current items:

- **Certificate images** — `cert-aau-prolab.jpg`, `cert-scrum-psm1.jpg`,
  `cert-ida-leadership.jpg` are referenced but not in the repo. They degrade to a
  styled placeholder, so nothing is broken.
- **CS50P** — the detail page doesn't say what the application actually does.
- **AMU certificate date** — not on the CV.
- **MP-01 catcher render** and **MP-03 microscopy images** — the report copies were
  too low-resolution to extract cleanly.

Resolved: the trash compactor report is back (recompressed 50 MB → 7.4 MB and
committed normally, not through LFS). MP-01/MP-03/MP-04 all have figures.
