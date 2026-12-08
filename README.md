# Bethel Amadi — Personal Portfolio v2

A framework-free static rebuild of Bethel Amadi's personal portfolio.

## Positioning

AI Software & Computer Systems Engineer  
Agentic Automation Engineer  
Product Architect  
Founder — [Klonix Technologies](https://klonix-tech.vercel.app)

## Structure

- `index.html` — semantic portfolio markup, Open Graph/Twitter metadata, and `Person` JSON-LD
- `style.css` — responsive dark-mode design system with WCAG AA contrast and reduced-motion support
- `script.js` — accessible mobile navigation, active section highlighting, CSP-safe image fallback, and dynamic year
- `robots.txt` — crawler directives
- `assets/Profile_Pic.jpg` — optimized portrait (58 KB) served via `<picture>`
- `assets/Profile_Pic.png` — original PNG fallback & Apple Touch Icon
- `assets/favicon.svg` — lightweight SVG brand favicon
- `assets/og-image.png` — 1200×630 Open Graph / social preview card

## Deployment (GitHub Pages)

This site is intentionally framework-free and deploys directly to GitHub Pages (or Vercel / Cloudflare Pages):

```bash
git status
git add .
git commit -m "Redesign personal portfolio v2"
git push origin main
```

Live GitHub Pages URL: `https://amadibethel.github.io/my_portfolio/`  
*(When moving to a custom domain, update `canonical`, `og:url`, `og:image`, `twitter:image`, and JSON-LD `url` in `index.html`.)*

## Important Links

- GitHub: https://github.com/amadibethel
- LinkedIn: https://www.linkedin.com/in/amadibethel/
- Behance: https://www.behance.net/amadibethel
- X: https://x.com/itsgodfada
- Klonix Technologies: https://klonix-tech.vercel.app

## Content Notes

- Update any project status that moves from concept/in-progress to production, and replace placeholder GitHub/LinkedIn links with dedicated project repos, live demos, or case studies.
- Replace the placeholder LinkedIn profile links in `#writing` (`index.html`) with direct article/post URLs.
