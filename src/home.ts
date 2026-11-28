/**
 * What the home page shows that comes from elsewhere, read once at build time: the
 * radios (src/data/radios.json), the newest release and the contributors
 * (scripts/community.mjs), the photos in _media, and the news posts.
 * Anything missing comes back empty and the home page leaves that part out.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ImageMetadata } from 'astro';
import { getCollection } from 'astro:content';
import radioList from './data/radios.json';

/** The site's top, with a slash at the end. */
export const top = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Where people can suggest a change or send a photo without editing a file. */
export const SUGGEST_URL = 'https://github.com/OpenRTX/openrtx.github.io/issues/new';

/** Reads a JSON file under public/, or null when the build did not make it. */
function publicJson<T>(path: string): T | null {
  try {
    return JSON.parse(readFileSync(join(process.cwd(), 'public', path), 'utf8')) as T;
  } catch {
    return null;
  }
}

/** One radio of the home page (src/data/radios.json), in the order shown. */
export interface Radio {
  id: string;
  name: string;
  aka?: string;
  /** Its drawing's file name in public/radios/. */
  drawing: string;
  /** What it needs for M17, as the M17 and development status pages say. */
  m17: 'built-in' | 'mod' | 'none';
  m17Note?: string;
}

/** The radios the newest release has firmware for. */
export const radios = radioList as Radio[];

/** What a radio needs for M17, in a few words. */
export function m17Label({ m17, m17Note }: Radio): string {
  const text = {
    'built-in': 'M17 built in',
    mod: 'M17 after a hardware mod',
    none: 'No M17: the hardware cannot',
  }[m17];
  return m17Note ? `${text} (${m17Note})` : text;
}

/** One person from GitHub's contributor list (scripts/community.mjs). */
export interface Contributor {
  login: string;
  url: string;
  /** Path of their picture under the site's top, or null when it could not be fetched. */
  picture: string | null;
  contributions: number;
}

/** Stars, start date, newest release and contributors of the firmware repository, or null without them. */
export const community = publicJson<{
  stars: number;
  created?: string;
  release?: { id: string; date: string } | null;
  contributors: Contributor[];
}>('community/community.json');

/** A date as the site writes it: 4 Oct 2026. */
export function shortDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

// The website's photos, imported so Astro can make them the size the page shows. JPEGs only:
// a PNG taken in here is also published at its full size (one of them is 28 MB).
const media = import.meta.glob<{ default: ImageMetadata }>('./content/docs/_media/*.{jpg,jpeg,JPEG,JPG}', {
  eager: true,
});

/** A photo from the _media folder by file name, or undefined when it is not there. */
export function photo(name: string): ImageMetadata | undefined {
  return media[`./content/docs/_media/${name}`]?.default;
}

/** One news post: its address under the site's top, title and date. */
export interface Post {
  href: string;
  title: string;
  date: Date;
}

/**
 * The news posts, newest first. Their dates are in their file names: either at the start
 * (2025-10-05-announcing…) or at the end (…-20261019).
 */
export async function posts(): Promise<Post[]> {
  const entries = await getCollection('docs', (e) => e.id.startsWith('posts/'));
  return entries
    .map((e) => {
      const name = e.id.slice('posts/'.length);
      const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(name) ?? /(\d{4})(\d{2})(\d{2})$/.exec(name);
      return m
        ? { href: `${top}${e.id}/`, title: e.data.title, date: new Date(`${m[1]}-${m[2]}-${m[3]}T00:00:00Z`) }
        : null;
    })
    .filter((p): p is Post => p !== null)
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}
