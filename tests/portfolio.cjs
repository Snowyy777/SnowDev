process.env.PLAYWRIGHT_BROWSERS_PATH ||= '0';
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const url = process.env.BASE_URL || 'http://127.0.0.1:8765/SnowDev/';
const projects = ['SnowMenu', 'SnowBarber', 'SnowShop', 'SnowFlora', 'SnowPet'];

async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 840 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  const click = (selector) => page.locator(selector).click();
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  );
  if (width < 930) {
    await click('.toggle');
    assert(await page.locator('nav').isVisible());
    await page.keyboard.press('Escape');
    assert(!(await page.locator('nav').isVisible()));
    await click('.toggle');
  }
  await click('nav a[href="#portfolio"]');
  await page.waitForURL('**/#portfolio');
  assert.equal(await page.locator('article').count(), projects.length);
  await click('#forward');
  await page.waitForFunction(() => document.querySelector('#cards').scrollLeft > 0);
  await click('#prev');
  await page.waitForFunction(() => document.querySelector('#cards').scrollLeft < 2);
  for (const [i, id] of projects.entries()) {
    const card = page.locator('article').nth(i);
    const href = await card.locator('a').evaluate((a) => a.href);
    assert.equal(new URL(href).pathname, '/' + id + '/');
    if (id === 'SnowMenu' || url.startsWith('https:'))
      assert.equal(href, 'https://snowyy777.github.io/' + id + '/');
    if (process.env.CHECK_LINKS === '1') {
      const response = await page.request.get(href);
      assert.equal(response.status(), 200, href);
      assert((await response.text()).includes(await card.locator('h3').textContent()), href);
    }
    await card.locator('.capture').click();
    assert(await page.locator('dialog').isVisible());
    assert.equal(await page.locator('dialog a').evaluate((a) => a.href), href);
    for (const [mode, expected] of [
      ['Celular', 390],
      ['Computador', 1280],
    ]) {
      await page.getByRole('button', { name: mode, exact: true }).click();
      const w = await page.locator('.screen img').evaluate(async (img) => {
        await img.decode();
        return img.naturalWidth;
      });
      assert.equal(w, expected);
    }
    await page.keyboard.press('Escape');
    assert(!(await page.locator('dialog').isVisible()));
  }
  await click('details:last-child summary');
  assert(await page.locator('details:last-child p').isVisible());
  const email = await page.textContent('#email span');
  assert((await page.getAttribute('#contato a', 'href')).startsWith('mailto:' + email + '?'));
  // Simular a área de transferência para não alterar o conteúdo do usuário.
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (value) => (window.copied = value) },
    }),
  );
  await click('#email');
  assert.equal(await page.evaluate(() => window.copied), email);
  await click('footer .link');
  await page.waitForURL('**/#inicio');
  assert.deepEqual(errors, []);
  await page.close();
  console.log('Portfólio e contato aprovados em ' + width + 'px');
}
(async () => {
  const browser = await chromium.connectOverCDP(process.env.CDP_URL || 'http://127.0.0.1:9224');
  try {
    for (const width of [390, 1280]) await check(browser, width);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
