#!/usr/bin/env node
/**
 * Checks the built site's own links: every page, heading, picture and file that a page in
 * dist/ points at must be there. Links to other sites are not followed.
 *
 *   node scripts/links.mjs [dist]        SITE_BASE as for the build
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * The broken links of the site in `dist`, each as "page: link (why)".
 * @param {string} dist
 * @param {string} base the path the site was built for, with a slash at both ends
 * @returns {string[]}
 */
export function brokenLinks(dist, base) {
  const pages = new Map(
    readdirSync(dist, { recursive: true })
      .filter((f) => f.endsWith('.html') && !f.startsWith('emulator'))
      .map((f) => [join(dist, f), readFileSync(join(dist, f), 'utf8')]),
  );
  const broken = [];
  for (const [file, html] of pages) {
    const page = relative(dist, file).split(sep).join('/');
    const here = new URL(base + page.replace(/index\.html$/, ''), 'http://site');
    for (const [, link] of html.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
      const to = new URL(link.replaceAll('&amp;', '&'), here);
      if (to.origin !== here.origin) continue;
      if (!to.pathname.startsWith(base)) {
        broken.push(`${page}: ${link} (outside ${base})`);
        continue;
      }
      let target = join(dist, decodeURIComponent(to.pathname.slice(base.length)));
      if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
      const id = decodeURIComponent(to.hash.slice(1));
      if (!existsSync(target)) broken.push(`${page}: ${link} (no such page or file)`);
      else if (id && pages.has(target) && !pages.get(target).includes(`id="${id}"`))
        broken.push(`${page}: ${link} (no such heading)`);
    }
  }
  return [...new Set(broken)];
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const base = `/${(process.env.SITE_BASE ?? '/').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');
  const broken = brokenLinks(process.argv[2] ?? 'dist', base);
  for (const line of broken) console.error(line);
  console.log(broken.length ? `links: ${broken.length} broken` : 'links: all good');
  process.exitCode = broken.length ? 1 : 0;
}
