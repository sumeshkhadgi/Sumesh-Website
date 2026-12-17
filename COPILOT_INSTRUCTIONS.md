# COPILOT TASK — IMPLEMENT V4 AS PROVIDED (DO NOT REDESIGN)

This repository is intended to receive the supplied V4 website project. The ZIP
contains a complete multi-page static website. Your job is to install this exact
project structure, not to reinterpret the design or redesign the current page.

## Mandatory workflow
1. Inspect the entire repository and the supplied V4 project folder.
2. Treat the V4 files as the source of truth for website layout, styling,
   content structure, page names and navigation.
3. Copy the *contents* of the V4 project folder into the repository root.
   Do not nest the project inside another folder.
4. Replace obsolete website files only after identifying them. Preserve
   repository metadata, `.git`, GitHub workflow/configuration, and any existing
   custom-domain configuration that is still required.
5. Preserve an existing correct `CNAME`. The V4 project includes
   `CNAME` containing `sumeshkhadgi.com.np`; do not create conflicting domain
   configuration.
6. Do not convert the site to React, Next.js, Vue, Vite, Astro, or another
   framework. Plain HTML/CSS/vanilla JS is deliberate because the owner wants
   to learn and edit the code.
7. Do not collapse pages into one page or replace the multi-page navigation
   with anchor links.
8. Do not invent personal details, employers, credentials, achievements,
   projects, photographs, social profile URLs or article content.
9. Do not change the visual design unless a change is necessary to fix a
   demonstrable bug. Report any such change.
10. Before committing, verify all local links, CSS/JS paths, images, page loads,
    mobile navigation, theme toggle, writing filters and search.
11. Create a branch and a pull request. Do not force-push or overwrite `main`
    without explicit approval.

## Required final structure
The repository root must contain at least:
- index.html
- about.html
- resources.html
- off-the-clock.html
- now.html
- contact.html
- writing/index.html
- writing/posts/ (article pages)
- work/index.html
- work/projects/project-template.html
- assets/css/style.css
- assets/js/main.js
- assets/img/
- assets/downloads/
- README.md
- COPILOT_INSTRUCTIONS.md
- CNAME

## Validation checklist
- `index.html` opens as the home page.
- Each top-level navigation link opens a separate HTML file.
- All pages share the same header, footer, typography, colours and responsive
  behaviour.
- No links point to missing pages.
- All images have useful alt text or are clearly labelled placeholders.
- No external build dependency is required.
- GitHub Pages can serve the project directly from the repository root.
- The custom domain file is preserved.
- The result is the V4 project supplied by the user, not a redesign of V3.

If the ZIP is unavailable to your agent, ask the user to extract it and open
the extracted folder as the workspace, or copy the ZIP contents into the
repository. Do not proceed by redesigning the old homepage from scratch.
