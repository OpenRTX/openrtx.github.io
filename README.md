# openrtx.org

The website of [OpenRTX](https://github.com/OpenRTX/OpenRTX), free and open source
firmware for digital ham radios. The pages are in
[`src/content/docs/`](src/content/docs/): the about page that used to be this README is
[`about.md`](src/content/docs/about.md).

To change a page, see [CONTRIBUTING.md](CONTRIBUTING.md), or the site's own
[Help improve this site](https://openrtx.org/contribute/) page.

## Building the site

The site is built with [Astro](https://astro.build) and
[Starlight](https://starlight.astro.build). It needs Node.js 22.12 or newer.

```sh
npm install
npm run data      # the newest release and the contributors, for the home page
npm run dev       # a live preview at http://localhost:4321/
npm run build     # the site, in dist/
```

`npm run data` asks GitHub for the firmware's newest release, stars, and contributors with
their pictures. The site builds without them; when GitHub does not answer, the last copy (in
`~/.cache/openrtx-website`) is used, or the home page leaves them out.

### Checks

```sh
npm run check                         # formatting and unit tests
SITE_BASE=/sub/path/ npm run build    # a build for a sub-path, as the browser tests expect
SITE_BASE=/sub/path/ npm run links    # the built site's own links
npx playwright install chromium
SITE_BASE=/sub/path/ npm run e2e      # the browser tests
```

### Looking at a pull request

Each pull request's `site` run has the built site attached for 14 days, as `site-preview`
under **Artifacts** on the run's page. Download and unzip it, then serve the folder:

```sh
python3 -m http.server 8000 --directory site-preview    # http://localhost:8000/
```

### Publishing

`.github/workflows/site.yml` builds and tests every pull request, and on `master`
publishes the site to GitHub Pages. `SITE_BASE`, the path the site is served under, comes
from Pages: `/` on openrtx.org, `/<repository>/` on a fork. The Pages source in the
repository's settings must be "GitHub Actions" **before** this workflow reaches `master`:
with "Deploy from a branch", Pages would serve these source files in place of the site.
A weekly run picks up a new firmware release.
