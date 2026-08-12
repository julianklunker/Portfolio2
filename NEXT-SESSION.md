# Next session — where things stand

Last updated: 2026-08-12

## State

Five commits, **none pushed**. The live site is still the old version.

```
96d6228  fix: remove link to the private CS50 submission repo
a23b0a6  feat: restore the trash compactor report download
1635ef3  feat: add project figures extracted from the source reports
5cf09a5  feat: add project detail pages from source reports, correct sitewide facts
ab4e9ed  feat: rebuild site around a "technical datasheet" design system
```

## Done

**Design system** — `variables.css` / `global.css` / `site.css` / `contact.css`.
One accent (CAD orange), teal reserved for status, near-square corners, CAD drawing
grid, Instrument Serif + Public Sans + IBM Plex Mono. Design rules in `CLAUDE.md`.

**Six project pages** in `src/project/`, written from the actual reports:

| ID | Project | Headline |
|---|---|---|
| MP-04 | Plastic Sorting Machine | Hyperspectral 380–1740 nm, 2 delta robots, PCA+SVM, mount FEA'd to SF 4 (10.44 MPa converged) |
| MP-03 | Towpreg Machine | Built for FiberJoints — 0.74 kr/m vs 1.30 kr/m market |
| MP-02 | Trash Compactor | 3:1 at 10 kPa, 822.11 DKK to produce vs 4,500 DKK target |
| MP-01 | Drone Launch & Landing | Rail launcher + bungee catcher, 5083 aluminium |
| SP-01 | CS50P Final Project | — |
| SP-02 | This website | — |

**Bugs fixed** — broken LFS PDF, SPA catch-all redirect, dead link to a *private*
CS50 repo, wrong GitHub link, inconsistent footers, 2025 copyright, 1.7 MB PNG,
emoji iconography, no focus styles, mobile menu traps, invented location.

**Figures** — five extracted from the reports, 413 KB total. Every card and detail
page now carries a real image.

**Report download** — MP-02 report restored, recompressed 50.2 MB → 7.4 MB,
committed as a normal blob (verified: starts `%PDF-1.3`, not an LFS pointer).

**Share card** — `og-cover.jpg` (1200x630) rendered in the site's own design
language and wired into all 11 content pages. Currently a root-relative URL; make
it absolute once the domain is set.

**Verified** — zero broken internal links (bar the three cert images below), zero
broken anchors, every external link resolves, one `<h1>` per page, all images have
alt + dimensions, and **zero horizontal overflow at 375px on all 12 pages**.

## Remaining

### Needs Julian

1. **Certificate images** — `cert-aau-prolab.jpg`, `cert-scrum-psm1.jpg`,
   `cert-ida-leadership.jpg`. Referenced but not in the repo; they degrade to a
   styled placeholder so nothing is broken.
2. **What the CS50P application actually does** — the only real hole left in the
   copy. Two or three sentences.
3. **AMU certificate date** — not on the CV.
4. **Location** — the CV says Storvorde; the site says "North Jutland, Denmark".
   Confirm what should be public.
5. **Live domain** — canonical URLs, `og:url`, `og:image` and the sitemap line in
   `robots.txt` are commented out pending it. Search `TODO: fill in`.
6. **IDA Polymer board role** — on the site but not in the CV. Confirm it's current.

### Worth doing

- **MP-01 catcher render** and **MP-03 microscopy / finished-tow photo** — the
  report copies were too low-resolution to extract cleanly. Re-export from CAD if
  available.
- **SP-03 "AI Agent Development"** is the last backlog item. Julian has public repos
  that may be it — `DinDrift` (AI automation agency site, Next.js), `Integrio`
  (Python), `heimdall` (TypeScript). Ask which, rather than guessing.
- **Publishing MP-03 / MP-04 reports.** Both currently say "Request the report".
  They were never on the old site, and they carry his group members' names, so
  that's his call — the compression script pattern is in commit `a23b0a6` if he
  says yes.

## Before pushing

```bash
cd src && python -m http.server 8788 --bind 127.0.0.1
```

Then:

```bash
git push
```

Netlify auto-deploys `main` in ~60s.

## Notes

- `PDFs/` is gitignored — 124 MB of source reports plus the CV. Never commit it.
- The CV has personal contact details and is not published anywhere on the site.
- Everything on the detail pages came from the reports. Anything not in a report is
  marked `TODO: fill in` rather than guessed — keep it that way.
- Where the report abstract and a figure disagreed, the figure won: the classifier
  separates PET/PLA/PE, not the "PET, PPE, PE" the MP-04 abstract lists.
