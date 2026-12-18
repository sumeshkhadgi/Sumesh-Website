# Sumesh Khadgi — Personal Website V4

A static, multi-page personal digital garden built with plain HTML, CSS and
vanilla JavaScript. No framework, package manager or build step is required.

## Routes and structure

```text
index.html
about.html
contact.html
now.html
off-the-clock.html
resources.html
writing/
  index.html
  posts/
    finance-systems.html
    digital-innovation-nepal.html
    desk-laboratory.html
    website-digital-garden.html
work/
  index.html
  projects/
    project-template.html
assets/
  css/style.css
  js/main.js
  img/
  downloads/
404.html
robots.txt
sitemap.xml
CNAME
.github/workflows/pages.yml
```

The pages use ordinary relative links. `/writing/` and `/work/` resolve to
their respective `index.html` files. The four writing pages are starter
prompts, not published articles. The Work cards are topic placeholders, not
claims of completed projects.

## Preview locally

From the repository root, run `python3 -m http.server 8000` and visit
`http://localhost:8000/`. Stop the server with Ctrl+C.

## Deploy to GitHub Pages

The `pages.yml` workflow publishes the repository root to GitHub Pages after
pushes to `main`. It uses the official Pages configure, upload and deploy
actions; the site itself has no build dependencies.

1. In **Settings → Pages**, select **GitHub Actions** as the build and
   deployment source if it is not already selected.
2. Keep the root `CNAME` value as `sumeshkhadgi.com.np`.
3. At the domain's DNS provider, remove conflicting apex records and add these
   A records for `@`: `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, and `185.199.111.153`. If the provider supports IPv6,
   add GitHub Pages' AAAA records:
   `2606:50c0:8000::153`, `2606:50c0:8001::153`,
   `2606:50c0:8002::153`, and `2606:50c0:8003::153`. An ALIAS/ANAME record
   targeting `sumeshkhadgi.github.io` may be used instead when supported.
   Wait for DNS verification in **Settings → Pages**.
4. Once the domain is verified, enable **Enforce HTTPS** in **Settings →
   Pages**.

The first Pages run requires the site to be enabled in **Settings → Pages**.
The workflow uses the repository's standard `GITHUB_TOKEN` and does not have
the elevated credential needed to create a Pages site itself. After selecting
**GitHub Actions** in step 1, rerun **Deploy static website to GitHub Pages**
from the Actions tab with the `main` branch selected. Confirm the workflow
finishes successfully before sharing the site.

`robots.txt` and `sitemap.xml` advertise the public routes on the custom
domain. The sitemap intentionally excludes the 404 page and internal assets.

## Add your own content

### Photos

The About page uses the existing `assets/img/sumesh-portrait.jpg`. Replace it
only with an approved, current photo. Put other optimised images in
`assets/img/` and use accurate `alt` descriptions. From a writing post, an
image path starts with `../../assets/img/`. Do not publish a placeholder or
unapproved photo as a real portrait.

### Writing

Duplicate a page in `writing/posts/`, give it a lowercase slug, update its
title, description, category and article content, then link it from
`writing/index.html`. The search and category filters use each card's
`data-category` and visible text.

### Projects

Duplicate `work/projects/project-template.html`, replace its prompts only with
accurate, approved public information, and add a card linking to it from
`work/index.html`. Do not claim outcomes or publish confidential employer,
donor, colleague or beneficiary information.

### Downloads

Put only files you own or may share in `assets/downloads/`, then add explicit
links to them in `resources.html` or the relevant page. The public CV is linked
from About. The directory note is not a downloadable resource.

### Contact details

Confirm the email address and replace generic social links with verified
profiles before promoting the site. The current contact link is mailto-based;
it does not submit a server-side form.
