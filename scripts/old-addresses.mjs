/**
 * Where an address of the old docsify site (`/#/page?id=heading`) is now, or null when
 * `hash` is not one. Those links are in the firmware's README and all over the forums.
 *
 * astro.config.mjs puts this function's own text into every page, so it must not use
 * anything from outside itself. Only plain page paths are followed: the result always
 * starts with `base`, so a link cannot send anybody to another site.
 * @param {string} hash location.hash
 * @param {string} base the path the site is served under, with a slash at both ends
 * @returns {string | null}
 */
export function newAddress(hash, base) {
  if (!hash.startsWith('#/')) return null;
  const [page, query = ''] = hash.slice(2).split('?');
  let path = page
    .toLowerCase()
    .replace(/^\/+|\/+$/g, '')
    .replace(/\.md$/, '')
    .replace(/(^|\/)index$/, '');
  if (!/^[\w./-]*$/.test(path)) return base;
  // docsify put an underscore in front of an id that starts with a digit.
  const id = (/(?:^|&)id=([^&]+)/.exec(query)?.[1] ?? '').replace(/^_(?=\d)/, '');
  // The old front page was the README, which is the about page now.
  if (path === 'readme' || (path === '' && id)) path = 'about';
  return base + (path ? `${path}/` : '') + (id ? `#${id}` : '');
}
