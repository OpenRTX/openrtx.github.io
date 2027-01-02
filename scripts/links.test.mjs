import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { brokenLinks } from './links.mjs';

it('finds links to pages, headings and files that are not there', () => {
  const dist = mkdtempSync(join(tmpdir(), 'links-'));
  mkdirSync(join(dist, 'guide'));
  writeFileSync(
    join(dist, 'index.html'),
    '<a href="guide/">ok</a><a href="/x/guide/#start">ok</a><a href="https://example.com/nope">ok</a>' +
      '<a href="guide.md">old style</a><a class="b" href="guide/#nope">no heading</a><img src="/logo.svg">',
  );
  writeFileSync(join(dist, 'guide', 'index.html'), '<h2 id="start">Start</h2><a href="../">ok</a>');
  expect(brokenLinks(dist, '/x/')).toEqual([
    'index.html: guide.md (no such page or file)',
    'index.html: guide/#nope (no such heading)',
    'index.html: /logo.svg (outside /x/)',
  ]);
});
