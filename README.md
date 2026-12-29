# Girraj Jangid — Personal Portfolio

A polished, dependency-free personal portfolio for **Girraj Jangid**, Lead AI Forward Deployed Engineer & Data Scientist. Built as a single static page with rich motion, custom visuals, and no build step — ready to host on GitHub Pages.

> From ambitious AI ideas to systems that ship.

---

## Highlights

- **Editorial dark/light art direction** — deep green-black chapters alternate with warm paper sections, acid-lime accents, serif italic display type, and mono labels.
- **Custom motion system** — cinematic preloader, custom cursor with contextual labels, scroll progress bar, film-grain overlay, canvas particle field, 3D card tilt, magnetic buttons, cursor spotlight cards, scroll reveals, animated counters, and a kinetic marquee.
- **Substantive content from the LinkedIn profile** — experience at Koantek, ReNew Power, Climate Connect, Axis India, Grras Solution and Backbone Software; measurable outcomes; certifications and awards.
- **Interactive sections** — accessible tabbed tech-stack explorer, expandable career timeline, copy-email button with feedback, and a clip-path mobile menu.
- **Responsive & accessible** — layouts tuned from 360 px phones to wide desktops, keyboard-friendly tabs/accordion, skip link, focus styles, semantic landmarks, ARIA state, and full `prefers-reduced-motion` support.
- **Zero runtime dependencies** — hand-written HTML, CSS and vanilla JavaScript; self-hosted fonts (Manrope, Instrument Serif Italic, JetBrains Mono); no external requests at runtime.

---

## Project structure

```text
.
├── index.html                     # All page markup + inline SVG icon sprite
├── assets/
│   ├── css/
│   │   ├── base.css               # Tokens, fonts, reset, chrome, header, menu, buttons
│   │   ├── sections.css           # Hero, marquee, about, expertise + animated visuals
│   │   ├── showcase.css           # Impact, stack, process, journey, credentials, contact, footer
│   │   └── responsive.css         # Breakpoints, touch behaviour, reduced-motion rules
│   ├── js/
│   │   └── main.js                # Preloader, cursor, canvas, reveals, tabs, accordion, copy
│   ├── fonts/                     # Self-hosted woff2 files
│   ├── img/og-image.png           # 1200×630 social share image
│   └── favicon.svg
├── .github/workflows/deploy.yml   # GitHub Pages deployment workflow
├── .nojekyll
└── README.md
```

---

## Preview locally

No installation or build is needed. From the project root, run any static server:

```bash
# Python 3
python -m http.server 4173

# or Node.js
npx serve .
```

Then open <http://localhost:4173>.

> Opening `index.html` directly via `file://` mostly works, but a local server is recommended so the copy-email button and fonts behave consistently.

---

## Publish with GitHub Pages

1. Create a new repository on GitHub (for example `portfolio` or `<username>.github.io`).
2. From this folder, initialise git and push the `main` branch:

   ```bash
   git init
   git add .
   git commit -m "Launch personal portfolio"
   git branch -M main
   git remote add origin https://github.com/Girrajjangid/<repo-name>.git
   git push -u origin main
   ```

3. On GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) runs on every push to `main` (or manually via **Actions → Deploy portfolio to GitHub Pages → Run workflow**), uploads the site, and publishes it.
5. The site goes live at `https://<username>.github.io/<repo-name>/` (or `https://<username>.github.io/` for a `<username>.github.io` repo).

### After the first deploy

- Replace the **relative** `og:image` / `twitter:image` paths and add matching canonical / `og:url` tags in `index.html` using your final URL, e.g. `https://girrajjangid.github.io/portfolio/assets/img/og-image.png`. Social platforms expect absolute image URLs.
- All asset paths are relative, so the site works from any sub-path without changes.

---

## Customising content

| What | Where |
| --- | --- |
| Colours, fonts, spacing tokens | `assets/css/base.css` (`:root`) |
| Section copy, metrics, roles, certifications | `index.html` |
| Case-study counters | Elements with `data-count`, `data-prefix`, `data-suffix` in `index.html` |
| Social preview image | Replace `assets/img/og-image.png` (recommended 1200×630) |
| Contact email / social URLs (LinkedIn, GitHub, LeetCode) | Search `index.html` for `girraj.jangid.14581@gmail.com`, `linkedin.com`, `github.com`, `leetcode.com` |

### Motion and accessibility notes

- Motion is driven by `assets/js/main.js`; elements opt in with classes such as `.reveal`, `data-tilt`, `.magnetic`, `.spotlight`, and `data-cursor`.
- With `prefers-reduced-motion: reduce`, the preloader, custom cursor, canvas animation, marquee, floats and reveal transitions are disabled and all content is shown immediately.
- Without JavaScript, the full page content remains readable: timeline panels stay open and the first stack panel is displayed.

---

## Credits

- Content sourced from Girraj Jangid's LinkedIn profile.
- Typography: [Manrope](https://fonts.google.com/specimen/Manrope), [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) — self-hosted under their respective SIL Open Font Licenses.
- Design & development: custom, dependency-free HTML/CSS/JS.
