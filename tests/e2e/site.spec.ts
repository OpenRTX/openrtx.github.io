/**
 * The website: the old docsify addresses, the sidebar, where pages are edited, the footer,
 * and the home page with its radios. The base address is the site's top.
 */
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

/** The radios the home page lists. */
const radios = JSON.parse(readFileSync(new URL('../../src/data/radios.json', import.meta.url), 'utf8')) as {
  id: string;
  name: string;
}[];

test('every page says whose it is, the firmware’s licence, and which commit it was built from', async ({
  page,
}) => {
  for (const address of ['user_guide/', '', 'hardware/c62/']) {
    await page.goto(address);
    const footer = page.getByTestId('site-licence');
    await expect(footer, address).toContainText('© OpenRTX contributors');
    await expect(footer.getByRole('link', { name: 'GPL-3.0-or-later' })).toBeVisible();
    // The website's own text has no licence yet, and the footer does not claim one.
    await expect(footer).toContainText('licence not chosen yet');
    await expect(footer.getByRole('link', { name: '#19' })).toHaveAttribute(
      'href',
      'https://github.com/OpenRTX/openrtx.github.io/issues/19',
    );
    const build = page.getByTestId('site-build');
    await expect(build, address).toHaveText(/^Build [0-9a-f]{7}\.$/);
    const commit = (await build.textContent())!.replace(/^Build |\.$/g, '');
    await expect(build.getByRole('link')).toHaveAttribute(
      'href',
      `https://github.com/OpenRTX/openrtx.github.io/commit/${commit}`,
    );
  }
  await page.getByTestId('site-licence').getByRole('link', { name: 'credits' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Credits');
});

test('every page of the old website is in the sidebar', async ({ page }) => {
  await page.goto('user_guide/');
  const sidebar = page.locator('#starlight__sidebar');
  // The old site's sidebar, its orphans, and the developers' guide's pages.
  for (const slug of [
    'about',
    'get_in_touch',
    'posts',
    'dev_status',
    'user_guide',
    'developers_guide',
    'hardware/hardware',
    'accessibility',
    'm17/m17',
    'binary_cps_format',
    'docrepository',
    'hackathon',
    'compiling',
    'tests',
    'linux',
    'software',
    'nvm',
    'software_modes',
    'coding_style',
    'peripheral_table',
    'rtxlink',
    'website',
    'at1846_registers',
  ]) {
    await expect(sidebar.locator(`a[href$="/${slug}/"]`), slug).toHaveCount(1);
  }
  await expect(sidebar.locator('a[href="https://github.com/OpenRTX/OpenRTX-external-docs"]')).toHaveCount(1);
});

test('the old website’s files that are not pages are served where they were', async ({ request }) => {
  // Matrix finds openrtx.org's server here; the emulator, the icons and the manifest have their own addresses.
  const matrix = await request.get('.well-known/matrix/server');
  expect(matrix.status()).toBe(200);
  expect(await matrix.json()).toHaveProperty(['m.server']);
  for (const path of [
    'emulator/',
    'emulator/openrtx_linux.wasm',
    'favicon.ico',
    'icons/favicon-32x32.png',
    'site.webmanifest',
    'browserconfig.xml',
    'CNAME',
  ]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test('an address of the old docsify site lands on the new page, at the heading it named', async ({
  page,
}) => {
  await page.goto('#/user_guide?id=flashing-openrtx-to-your-radio');
  await expect(page).toHaveURL(/\/user_guide\/#flashing-openrtx-to-your-radio$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Users guide');

  await page.goto('#/hardware/ttwrplus');
  await expect(page).toHaveURL(/\/hardware\/ttwrplus\/$/);
  // The old folder name had capitals; addresses here do not.
  await page.goto('#/posts/index');
  await expect(page).toHaveURL(/\/posts\/$/);
  await page.goto('#/M17/m17?id=hardware-modifications');
  await expect(page).toHaveURL(/\/m17\/m17\/#hardware-modifications$/);
  // The old site's own redirects, to the M17 folder, still lead there.
  await page.goto('#/md380_mods');
  await expect(page).toHaveURL(/\/m17\/md380_mods\/$/);
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
});

test('every page is edited where it is kept, in this repository', async ({ page }) => {
  for (const [address, file] of [
    ['user_guide/', 'src/content/docs/user_guide.md'],
    ['hardware/c62/', 'src/content/docs/hardware/c62.md'],
    ['contribute/', 'src/content/docs/contribute.mdx'],
  ]) {
    await page.goto(address);
    await expect(page.getByRole('link', { name: 'Edit page' }), address).toHaveAttribute(
      'href',
      `https://github.com/OpenRTX/openrtx.github.io/edit/master/${file}`,
    );
  }
});

test('the home page leads with a photo, the radio’s own screen and figures counted at build time', async ({
  page,
}) => {
  await page.goto('');
  const hero = page.getByTestId('home-hero');
  await expect(hero.getByRole('heading', { level: 1 })).toHaveText('Firmware that frees your radio');
  await expect(hero).toContainText('OpenRTX is community-built firmware for');
  await expect(hero).toContainText('Free your radio');
  // The photo and the screen both load, the screen at whole pixels.
  const screen = hero.getByTestId('screen-fm').getByRole('img');
  for (const image of [hero.getByRole('img', { name: /T-TWR Plus running OpenRTX/ }), screen]) {
    await expect(image).toBeVisible();
    expect(await image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(screen).toHaveCSS('image-rendering', 'pixelated');
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 900 });
    for (const kind of ['fm', 'm17']) {
      const img = page.getByTestId(`screen-${kind}`).getByRole('img');
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
      const times = await img.evaluate(
        (i: HTMLImageElement) => i.getBoundingClientRect().width / i.naturalWidth,
      );
      expect(times, `${kind} at ${width}`).toBe(Math.round(times));
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width}`).toBeLessThanOrEqual(
      width,
    );
  }
  await page.setViewportSize({ width: 1280, height: 720 });
  const stats = page.getByTestId('home-stats');
  await expect(stats).toContainText(`Radios supported${radios.length}`);
  await expect(stats).toContainText(/v\d+\.\d+\.\d+/);
  // The gold button keeps its own colours inside the page's markup, and leads to the users' guide.
  const flash = hero.getByRole('link', { name: 'Flash your radio' });
  await expect(flash).toHaveCSS('color', 'rgb(0, 0, 0)');
  await expect(flash).toHaveAttribute('href', /user_guide\/#flashing-openrtx-to-your-radio$/);
  await expect(hero.getByRole('link', { name: 'Is my radio supported?' })).toHaveAttribute(
    'href',
    /dev_status\/$/,
  );
});

test('the home page’s radios are the released ones, with what each needs for M17', async ({ page }) => {
  await page.goto('');
  const section = page.getByTestId('home-runs-on');
  await expect(section.getByRole('heading', { level: 2 })).toHaveText('Radios that are supported today');
  await expect(section).toContainText('These radios have a supported release.');
  const cards = page.getByTestId('home-radios').locator('[data-testid^="home-radio-"]');
  await expect(cards).toHaveCount(radios.length);
  // M17 as they come first; no card says whether it was checked.
  await expect(cards.first().getByTestId('home-m17')).toContainText('M17 built in');
  await expect(cards.filter({ hasText: 'MD-UV380' }).getByTestId('home-m17')).toContainText(
    'after a hardware mod',
  );
  await expect(section.getByText(/checked/i)).toHaveCount(0);
  // Each drawing is served by this site.
  for (const drawing of await cards.locator('img').all()) {
    await drawing.scrollIntoViewIfNeeded();
    await expect.poll(() => drawing.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    expect(await drawing.evaluate((img: HTMLImageElement) => new URL(img.src).host)).toBe(
      new URL(page.url()).host,
    );
  }
});

test('the home page names the people behind OpenRTX and its newest posts', async ({ page }) => {
  await page.goto('');
  const people = page.getByTestId('home-people');
  for (const call of ['IU2KIN', 'IU2KWO', 'IU2NUO', 'IU2NRO']) await expect(people).toContainText(call);
  // Contributors only when the build could ask GitHub, each picture served by the site itself.
  const pictures = page.getByTestId('home-contributors').getByRole('img');
  if ((await pictures.count()) > 0) {
    const host = await pictures.first().evaluate((img: HTMLImageElement) => new URL(img.src).host);
    expect(host).toBe(new URL(page.url()).host);
  }
  const news = page.getByTestId('home-news').getByRole('link');
  await expect(news).toHaveCount(3);
  const title = (await news.first().locator('b').textContent())!;
  await news.first().click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
});

test('the home page asks for photos through this repository’s issues', async ({ page }) => {
  await page.goto('');
  await expect(page.getByTestId('home-bench').getByRole('link', { name: 'Send a photo' })).toHaveAttribute(
    'href',
    'https://github.com/OpenRTX/openrtx.github.io/issues/new',
  );
  await expect(
    page.getByTestId('home-community').getByRole('link', { name: 'Join on Discord' }),
  ).toBeVisible();
});

test('the home page and a page of the guide load with no failed requests or console errors', async ({
  page,
}) => {
  const problems: string[] = [];
  page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
  for (const address of ['', 'user_guide/', 'hardware/c62/', 'm17/mduv380_mods/']) {
    await page.goto(address, { waitUntil: 'networkidle' });
  }
  expect(problems).toEqual([]);
});
