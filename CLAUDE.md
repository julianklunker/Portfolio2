# Portfolio Website — Claude Code Instructions
 
## Project overview
Personal portfolio site for a mechanical and software engineer. Hosted on GitHub + Netlify. Built with plain HTML, CSS, and vanilla JS (no framework needed unless you choose one). The goal is a fast, beautiful, maintainable site I can update by talking to Claude Code.
 
## Visual design
- The visual design lives in `stitch-design/`. Use it as the source of truth for colors, fonts, spacing, and layout.
- Extract the CSS variables, font imports, and color palette from `stitch-design/` and centralise them in `src/styles/variables.css`.
- Do not deviate from the Stitch design aesthetics. If something isn't covered by the design, match its style closely.
## Content source
- My old website content is in `old-content/`. Extract all text, project descriptions, certificate details, and contact info from there.
- Do not invent or fabricate any content. If something is missing, leave a clearly marked `<!-- TODO: fill in -->` placeholder.
## Site structure
```
src/
  index.html          ← Landing page
  contact.html        ← Contact page
  styles/
    variables.css     ← Design tokens (colors, fonts, spacing)
    global.css        ← Resets, typography, shared components
    home.css
    contact.css
  js/
    transitions.js    ← Page transitions and scroll animations
  assets/
    images/
```
 
## Pages
 
### Landing page (index.html)
Must include:
- Hero section: name, one-line title, short bio (from old-content)
- Certificates section: cards with certificate name, issuer, year
- Mechanical projects section: cards with project name, description, image if available
- Software projects section: cards with project name, description, tech tags — must include website creation projects and AI agent projects
- Smooth scroll navigation
### Contact page (contact.html)
Must include:
- Contact form (name, email, message) — use Netlify Forms (add `netlify` attribute to the form tag, it works automatically)
- Links to LinkedIn / GitHub / email
- Keep it minimal and clean
## Transitions and animations
- Page transitions: fade-in on load using CSS `@keyframes` + a small JS listener on `DOMContentLoaded`
- Scroll animations: use `IntersectionObserver` to fade-in / slide-up sections as they enter the viewport. Class-based: add `data-animate="fade-up"` to any section that should animate.
- Project cards: subtle lift on hover (`transform: translateY(-4px)` + `box-shadow` transition, 200ms ease)
- Navigation links: underline slide-in on hover
- All animations must respect `prefers-reduced-motion`: wrap keyframe animations in `@media (prefers-reduced-motion: no-preference)`
- No jarring or distracting motion — smooth and professional
## Adding new projects (how to update)
To add a new project, I will say something like:
> "Add a new software project: [name], [description], [tech used]"
> "Add a new mechanical project: [name], [description]"
 
When I do this:
1. Add a new project card to the correct section in `index.html`
2. Match the exact same card HTML structure as the existing cards
3. Do not change any other part of the site
4. Commit with message: `feat: add [project name] to portfolio`
## Deployment
- Git remote is already set up pointing to GitHub
- Netlify is connected to the GitHub repo and auto-deploys on every push to `main`
- After making changes, always run: `git add . && git commit -m "[message]" && git push`
- I should see the live site updated within ~60 seconds of the push
## Code standards
- Semantic HTML5 elements (`<section>`, `<article>`, `<nav>`, `<main>`, `<footer>`)
- CSS custom properties for all colors and spacing — never hardcode hex values in component CSS
- Mobile-first responsive layout using CSS Grid and Flexbox
- No JavaScript frameworks — vanilla JS only, keep it lightweight
- Images should have descriptive `alt` attributes
- Keep files well-commented so future me (or Claude) can understand the structure quickly