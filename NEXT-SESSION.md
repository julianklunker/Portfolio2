# Next session — where things stand

Last updated: 2026-08-12

## State

- **Committed:** `ab4e9ed` — redesign to the "technical datasheet" direction
  (design rules are in `CLAUDE.md`).
- **Uncommitted:** project detail pages, listing-page updates, CV fact corrections.
- **Nothing has been pushed.** The live site is still the old version. Push is being
  held until the work is reviewed.

## Done

- New design system: `variables.css` / `global.css` / `site.css` / `contact.css`.
- All main pages rebuilt; 404, favicon, robots.txt added.
- Fixed: broken LFS PDF, SPA catch-all redirect, wrong GitHub link, inconsistent
  footers, 2025 copyright, 1.7 MB PNG (now 54 KB JPEG), emoji iconography, missing
  focus styles, mobile menu traps.
- **Six project detail pages** in `src/project/`, written from the real reports:
  - `drone-launch-system.html` — MP-01, wildfire surveillance drone launcher/catcher
  - `trash-compactor.html` — MP-02, 3:1 ratio, 10 kPa, 822 DKK production cost
  - `towpreg-machine.html` — MP-03, FiberJoints client, 0.74 kr/m vs 1.30 kr/m
  - `plastic-sorting-machine.html` — MP-04, hyperspectral imaging, G.O.O.N.E.R
  - `cs50p-final.html` — SP-01
  - `portfolio-site.html` — SP-02
- Prev/next chain wired as a cycle: MP-01 → 02 → 03 → 04 → SP-01 → SP-02 → MP-01.
- `projects.html` lists all six cards with real figures; backlog reduced to SP-03 only.
- `index.html` features MP-04 / MP-03 / MP-02; capabilities expanded to what the
  reports actually evidence (FEA, PCA/SVM, hyperspectral, life cycle costing, Fusion 360).
- CV facts applied sitewide: degree is **B.Sc. Mechanical and Manufacturing
  Engineering** (2024–2029 expected), location "North Jutland, Denmark", lowercase
  email. Added Institute Council member, MentorDanmark tutoring, education history,
  website-designer and interpreter work, and the AMU epoxy/isocyanate certification.
- Link check and quality audit both clean apart from the missing cert images below.

## Remaining

### Assets — the main thing holding the site back

- **Project figures.** MP-01, MP-03 and MP-04 detail pages have no images at all;
  their cards show a placeholder. Usable figures exist in the reports in `PDFs/`
  (gitignored). Each page has a `TODO: fill in` comment naming a suggested filename.
  MP-04 and MP-03 are the strongest projects and both are currently image-less.
- **Certificate images.** `cert-aau-prolab.jpg`, `cert-scrum-psm1.jpg`,
  `cert-ida-leadership.jpg` are referenced but not in the repo. They degrade to a
  styled placeholder, so nothing is broken — the cards are just weaker.
- **Trash compactor report PDF.** The original was lost (LFS pointer, object never
  uploaded). `PDFs/MP_MTD_P2 (1).pdf` is the source copy. Compress well under 10 MB
  before putting anything in `src/assets/pdf/`.

### Small content gaps

- **CS50P** — the detail page still doesn't say what the application actually does.
  Two or three sentences needed; it's the only real hole left in the copy.
- **AMU certificate date** — marked `TODO: fill in` in `certifications.html`.
- **IDA Polymer board role** — on the site but not in the CV. Worth confirming it's
  current before publishing.

### Domain-dependent

Canonical URLs, Open Graph `og:url` / `og:image`, and the sitemap line in
`robots.txt` are commented out pending the real domain. Search `TODO: fill in`.

### Open question for Julian

The CV gives his location as **Storvorde**. The site currently says "North Jutland,
Denmark" — a region rather than a town. Confirm which he wants public.

## Before pushing

```bash
cd src && python -m http.server 8788 --bind 127.0.0.1
```

Check every page at 375px and 1440px, keyboard tab order, and the mobile menu. Then:

```bash
git add . && git commit -m "feat: add project detail pages and correct sitewide facts" && git push
```

Netlify auto-deploys `main` in ~60s.

## Notes

- `PDFs/` is gitignored — 124 MB of source reports plus the CV. Never commit it.
- The CV contains personal contact details and is not published anywhere on the site.
  Don't publish it without asking.
- Everything on the detail pages came from the reports directly. Anything not in a
  report is marked `TODO: fill in` rather than guessed — keep it that way.
