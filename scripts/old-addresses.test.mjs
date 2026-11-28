import { describe, expect, it } from 'vitest';
import { newAddress } from './old-addresses.mjs';

describe('newAddress', () => {
  it.each([
    ['#/', '/'],
    ['#/README', '/about/'],
    ['#/?id=the-openrtx-project', '/about/#the-openrtx-project'],
    ['#/posts/index', '/posts/'],
    ['#/posts/2025-10-05-announcing-0.4.2-release', '/posts/2025-10-05-announcing-0.4.2-release/'],
    ['#/NVM.md', '/nvm/'],
    ['#/M17/m17?id=hardware-modifications', '/m17/m17/#hardware-modifications'],
    ['#/compiling?id=_2-obtaining-the-source-code', '/compiling/#2-obtaining-the-source-code'],
  ])('sends %s to %s', (old, now) => {
    expect(newAddress(old, '/')).toBe(now);
  });

  it('keeps the path the site is served under', () => {
    expect(newAddress('#/user_guide', '/sub/path/')).toBe('/sub/path/user_guide/');
  });

  it('leaves headings of the new pages alone', () => {
    expect(newAddress('#flashing-openrtx-to-your-radio', '/')).toBeNull();
    expect(newAddress('', '/')).toBeNull();
  });

  it.each([
    '#/\\example.com/x',
    '#//example.com',
    '#/\\/example.com',
    '#/https://example.com',
    '#/%5Cexample.com',
    '#/\t/example.com',
  ])('never leaves the site for %s', (hash) => {
    const to = new URL(newAddress(hash, '/'), 'https://openrtx.org/');
    expect(to.origin).toBe('https://openrtx.org');
  });
});
