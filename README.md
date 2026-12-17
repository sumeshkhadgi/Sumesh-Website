# Sumesh Khadgi — Personal Website V4

A multi-page personal digital garden built with plain HTML, CSS and JavaScript.
No framework, package manager, build step, or compilation is required.

## Source completeness note

The supplied V4 repository did not contain its intended homepage or
`work/index.html`. Its root `index.html` was the writing index, and has been
placed at `writing/index.html`. The root homepage and work index currently
identify these omissions rather than inventing personal or portfolio content;
replace them with the original V4 files when available.

## What this is

V4 is a genuine multi-page site, not a single-page redesign with anchor links.
It keeps the playful, eclectic visual direction of V3: warm paper background,
forest-green elements, pastel collage colours, expressive serif headings,
handmade/sticker-like details, and a friendly personal tone.

The site is intentionally broad: professional work, writing, research, things
made, hobbies, everyday life and current interests all have a place.

## Pages included

- `index.html` — home / overview
- `about.html` — personal introduction
- `writing/index.html` — searchable writing index
- `writing/posts/` — four example article templates
- `work/index.html` — projects, portfolio and things made
- `resources.html` — downloadable resources library
- `off-the-clock.html` — hobbies and everyday interests
- `now.html` — current activity snapshot
- `contact.html` — contact and social links

Shared CSS and JavaScript are in `assets/`. All navigation is ordinary relative
HTML links so the site works on GitHub Pages without a router.

## Run locally

1. Extract the ZIP.
2. Open the extracted `sumesh-website-v4` folder.
3. Double-click `index.html`, or use VS Code's Live Server extension.
4. Click every navigation item to confirm the pages open.

No `npm install`, build, or server configuration is required.

## Publish to GitHub Pages

1. Extract the ZIP on your computer.
2. Open the repository `sumeshkhadgi/Sumesh-Website` in GitHub Desktop, VS Code,
   or your preferred Git client.
3. Copy the *contents* of this folder into the repository root. The root should
   contain `index.html`, `about.html`, `writing/`, `work/`, and `assets/`.
4. Do not put the whole project inside an extra nested folder.
5. Keep your existing `CNAME` file (if present) and any required GitHub Pages
   configuration. The V4 package includes a `CNAME` placeholder for
   `sumeshkhadgi.com.np`; if your repository already has a correct one, keep it.
6. Commit to a new branch, review, then merge to `main`.
7. In GitHub, open Settings → Pages and confirm the existing publishing source.
8. Allow a few minutes for deployment, then test the custom domain and HTTPS.

## How to personalise

### Replace the portrait / photos
- Put your portrait at `assets/img/profile.jpg`.
- Put other images in `assets/img/`.
- Search the HTML for `REPLACE_IMAGE` to find image placeholders.
- Use descriptive alt text. Optimise large photos before uploading.

### Update text
- Search for `EDIT:` comments in the HTML.
- Replace all sample copy and starter ideas with your own writing.
- Starter article pages are examples/templates, not claims that the articles
  have been published.
- Keep employer, donor, colleague and beneficiary information confidential.
  Use dummy data or sanitised examples for public portfolio items.

### Add a writing post
1. Duplicate one of the files in `writing/posts/`.
2. Rename it with a short, lowercase slug, e.g. `learning-excel.html`.
3. Edit its title, category, date and body.
4. Add a card linking to it in `writing/index.html`.
5. Use relative links: from `writing/index.html`, a post link looks like
   `posts/learning-excel.html`.

### Add a project
1. Duplicate `work/projects/project-template.html`.
2. Add your project details and any screenshots to `assets/img/`.
3. Add a project card linking to the new page in `work/index.html`.
4. Never publish confidential work files.

### Add downloads
Put public files in `assets/downloads/` and link to them from `resources.html`.
Only publish files you own or have permission to share.

## Important technical notes

- Every page loads the same `assets/css/style.css` and `assets/js/main.js`.
- Pages use relative links and are compatible with GitHub Pages project/custom
  domain hosting.
- The menu, theme toggle, writing search/filter and modal are progressive
  enhancements. Content remains readable if JavaScript is unavailable.
- Theme preference is stored in `localStorage` when available.
- The contact form is a mailto-based starter; it does not submit to a server.
  Replace it with a real form service only if you choose to configure one.
- The included `CNAME` is a plain text domain declaration. Do not remove it if
  it is the active custom domain configuration.
