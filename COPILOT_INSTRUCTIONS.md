# Contributor instructions

This repository is a static personal website. Preserve its V4 visual language:
warm paper backgrounds, forest-green accents, pastel collage details, serif
headings, and the existing responsive layouts.

## Project map

- Root pages: Home, About, Contact, Now, Off the Clock and Resources.
- `writing/index.html` and `writing/posts/`: writing index and four starter
  article prompts.
- `work/index.html` and `work/projects/`: portfolio index and reusable project
  case-study template.
- `assets/css/style.css` and `assets/js/main.js`: shared presentation and
  progressive enhancements.
- `assets/img/` and `assets/downloads/`: owner-provided public assets.
- `404.html`, `robots.txt`, `sitemap.xml`, and root `CNAME`: static hosting and
  discovery files.
- `.github/workflows/pages.yml`: GitHub Pages deployment from `main`.

## Content and privacy

- Do not invent personal details, employers, credentials, achievements,
  projects, photographs, social URLs, results or article content.
- Treat the Work cards and four writing pages as prompts/templates until
  replaced with verified material.
- Do not publish confidential employer, donor, colleague or beneficiary data.
- Use images and downloads only when they are owned or approved for publication.
- Keep the CNAME at `sumeshkhadgi.com.np`.

## Implementation

- Keep the site plain HTML, CSS and vanilla JavaScript; do not add a framework,
  package manager or build step without a clear need.
- Use relative links and assets so nested pages work on GitHub Pages.
- Keep page titles, descriptions, canonical URLs and social metadata accurate.
- Preserve semantic headings, useful alt text, keyboard focus visibility,
  responsive navigation, theme persistence and reduced-motion support.
- When adding a public route, update navigation as appropriate, `sitemap.xml`,
  and these docs/checklist if the structure changes. Never put `404.html` in
  the sitemap.

## Before proposing changes

Run the local static server (`python3 -m http.server 8000`) and verify changed
routes, internal links, assets, mobile navigation, theme toggle and any Writing
filters. Run `node --check assets/js/main.js` after JavaScript edits. Check the
diff for secrets, unrelated deletions and accidental publication of private
content. GitHub Pages deploys the repository root through the workflow on
pushes to `main`.
