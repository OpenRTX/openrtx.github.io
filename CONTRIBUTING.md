# Contributing to openrtx.org

Thank you for helping. Every page of the site is a Markdown file in
[`src/content/docs/`](src/content/docs/); the address of a page is its path there, so
`src/content/docs/hardware/c62.md` is `openrtx.org/hardware/c62/`.

- **The easiest way:** the **Edit page** link at the bottom of every page opens its file
  here on GitHub. Change it, and GitHub walks you through proposing the change.
- **To suggest a change or send a photo** without editing: open an
  [issue](https://github.com/OpenRTX/openrtx.github.io/issues/new). Say who took any photo
  and how it may be used.
- **Every page starts with its title** between two `---` lines (`title: Retevis C62`).
  Keep those lines; the menu and the top of the page show the title.
- **Photos** go in `src/content/docs/_media/`. A page at the top of `src/content/docs`
  shows one with `![What it shows](./_media/photo.jpg)`; a page in a folder, such as
  `hardware/`, with `../_media/photo.jpg`.
- **Links to other pages** are addresses, not file names: `[guide](../user_guide/)` from a
  page at the top, `../../user_guide/` from a page in a folder. The pull request's checks
  fail on a link that leads nowhere.
- **The radios on the home page** are listed in `src/data/radios.json`, with their drawings
  in `public/radios/`. Update them when a release adds a radio.
- **The menu** on the left is set in `astro.config.mjs` (`sidebar`). New radio pages in
  `hardware/` and new posts in `posts/` appear there by themselves.

The site's code (the home page, the theme, the build) is described in the
[README](README.md#building-the-site).
