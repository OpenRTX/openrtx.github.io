---
title: "Contributing to the OpenRTX website"
---

This page discusses the basic setup for contributing to the OpenRTX website.

1. [Overview](#overview)
2. [Installing dependencies](#installing-dependencies)
3. [Obtaining the source code](#obtaining-the-source-code)
4. [Building and running the website](#building-and-running-the-website)
5. [Checking your changes for typos](#checking-your-changes-for-typos)

## Overview

The OpenRTX website is a _static site_. This means that content is pre-built and packaged for viewing in a browser without the need for a complex webserver or database configuration. This makes contributing to the website relatively simple, and only requires installing a few packages, many of which you may already have if you have done any kind of development before.

OpenRTX uses the [Astro](https://astro.build) static site generator with its [Starlight](https://starlight.astro.build) documentation theme, which converts Markdown files into HTML that can be rendered in a browser. This generated output is hosted on GitHub Pages.

---

## Installing dependencies

In order to build and run the website locally, you must have the following packages installed (this process may be specific to your Linux distribution or operating system):

- `git`
- `nodejs`, version 22.12 or newer
- `npm`

You can also install the `cspell` package to check your changes for any spelling errors:

```bash
npm i cspell -g
```
---

## Obtaining the source code

To obtain the source code for the OpenRTX website, clone the GitHub repository using the following command:

```bash
git clone https://github.com/OpenRTX/openrtx.github.io
```
---

## Building and running the website

Once you have cloned the repository, run the following commands inside the `openrtx.github.io/` directory:

```bash
npm install
npm run data
npm run dev
```

`npm install` fetches the packages used to build the website, and `npm run data` fetches the newest firmware release and the contributors shown on the home page.

In your terminal output you will see the following line:

```bash
Local    http://localhost:4321/
```

Open the URL displayed in the terminal output (typically `http://localhost:4321/` by default) to view your locally built version of the OpenRTX website.

You can now make changes to the website by editing any of the Markdown (`.md`) files in the `src/content/docs/` directory. When a file is modified and saved, your local version of the website should update automatically and show your changes live without needing to refresh your web browser.

---

## Checking your changes for typos
To check for spelling errors, you can use the `cspell` command installed earlier. For example, to check for spelling errors in the file you are reading right now, you can run the following command inside the `openrtx.github.io/` directory:

```bash
cspell src/content/docs/website.md
```
