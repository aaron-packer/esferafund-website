# Esfera Investment Group website (esferafund.com)

Plain static HTML site. No framework, no build step: what is in this folder is exactly what gets served.

## Layout
- `index.html`: Home
- `about/index.html`, `offerings/index.html`, `performance/index.html`, `contact/index.html`: one folder per page, so URLs stay `/about`, `/offerings` and so on.
- `404.html`: page-not-found page
- `assets/css/tailwind.css`: the original compiled Tailwind stylesheet. **Do not edit by hand.** It only contains classes the site already uses: a Tailwind class that appears nowhere in the HTML yet will have no effect.
- `assets/css/custom.css`: put all new or changed styling here as plain CSS. Brand colours and fonts are listed at the top.
- `assets/js/site.js`: header colour change on scroll, mobile menu, fade-in on scroll (`.reveal`), contact form, chart tooltips.
- `assets/img/`: photos (`hero.webp`, `beach.webp`, `cliffs.webp`) and `og-image.jpg` (link-preview image).
- `favicon.svg`: the Esfera globe mark

## Rules when editing
- **The header, mobile menu and footer are copied into every page.** A change to navigation, footer text or legal disclaimers must be made in all 6 HTML files (5 pages plus `404.html`, which has no header).
- To add a page: copy the closest existing page into a new folder as `index.html`, change its `<title>`, canonical link and content, then add the link to the desktop nav, the mobile menu (`#mobile-menu`) and the footer on every page.
- Header elements carry `data-top` / `data-solid` class lists. `site.js` swaps between them on scroll. Keep both lists when restyling the header.
- Contact form posts to Formspree form `maqgyzba` (submissions go to whoever owns that Formspree account). Keep `data-formspree`, `data-form-success` and `data-form-error` in place.
- Performance charts are hand-built inline SVG with a desktop and a mobile version (`data-chart-viewport` / `data-benchmark-viewport`). The mobile switch lives in `custom.css` (`.m-*` rules). Updating monthly numbers means editing the bar heights/positions, labels and `aria-label`s in both versions. Ask Claude to regenerate the SVG from a table of numbers rather than editing coordinates by hand.
- This is a regulated fund's site: never change performance figures, fees or disclaimer text unless the owner gives the exact new wording.

## Preview locally
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Deploy
Hosted on **GitHub Pages** from the `main` branch, repo root (repo: aaron-packer/esferafund-website).
Pushing to `main` publishes automatically, usually within a minute or two. No build command.
- `CNAME` holds the custom domain (esferafund.com). Don't delete or rename it.
- `.nojekyll` tells GitHub to serve files as-is. Keep it.
- DNS lives at Hostinger: apex A records -> GitHub Pages IPs, `www` CNAME -> aaron-packer.github.io. Leave MX/TXT (Google Workspace email, SPF) alone.
