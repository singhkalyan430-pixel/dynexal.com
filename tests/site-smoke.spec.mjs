import { test, expect } from 'playwright/test';

const BASE = process.env.SMOKE_BASE_URL || 'https://www.dynexal.com';
// Assert the production site is using the current cache-busted global navigation runtime.
const TOP_LEVEL_NAV = ['Home', 'Services', 'Solutions', 'Projects', 'Insights', 'Learning Hub', 'About', 'Contact'];

async function sitemapUrls(request) {
  const response = await request.get(`${BASE}/sitemap.xml`);
  expect(response.status()).toBe(200);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>(https:\/\/www\.dynexal\.com\/[^<]+)<\/loc>/g)].map(m => m[1]);
}

test('all sitemap URLs return HTTP 200', async ({ request }) => {
  const urls = await sitemapUrls(request);
  expect(urls.length).toBeGreaterThan(10);
  const failures = [];
  for (const url of urls) {
    const response = await request.get(url);
    if (response.status() !== 200) failures.push(`${response.status()} ${url}`);
  }
  expect(failures, failures.join('\n')).toEqual([]);
});

test('robots.txt is accessible and points to sitemap', async ({ request }) => {
  const response = await request.get(`${BASE}/robots.txt`);
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body).toContain('Allow: /');
  expect(body).toContain('https://www.dynexal.com/sitemap.xml');
});

test('homepage renders without same-origin request failures or page errors', async ({ page }) => {
  const failed = [];
  const errors = [];
  page.on('requestfailed', req => {
    if (new URL(req.url()).origin === new URL(BASE).origin) {
      failed.push(`${req.method()} ${req.url()} :: ${req.failure()?.errorText || 'failed'}`);
    }
  });
  page.on('pageerror', error => errors.push(error.message));

  await page.goto(BASE, { waitUntil: 'networkidle' });
  await expect(page).toHaveTitle(/Dynexal Technologies/i);
  await expect(page.locator('h1').first()).toBeVisible();
  await expect(page.locator('.site-header .logo-copy strong')).toHaveText('Dynexal Technologies');
  await expect(page.locator('script[src*="script.js"]').first()).toHaveAttribute('src', /20261211-global-nav5/);
  await expect(page.locator('.site-header .logo-mark')).toHaveCount(1);
  await expect(page.locator('.site-header .nav')).toBeVisible();
  expect(failed, failed.join('\n')).toEqual([]);
  expect(errors, errors.join('\n')).toEqual([]);
});

test('desktop global navigation labels and dropdown destinations are correct', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/portfolio.html`, { waitUntil: 'networkidle' });
  const nav = page.locator('.site-header .nav');
  await expect(nav).toBeVisible();
  await expect(nav.locator(':scope > a, :scope > div > a')).toHaveText(TOP_LEVEL_NAV);
  await expect(nav.locator('.has-dropdown')).toHaveCount(4);
  const learningHub = nav.locator(':scope > a[href="/academy/"]');
  await expect(learningHub).toHaveText('Learning Hub');
  await expect(learningHub.locator('xpath=..')).toHaveClass(/nav/);

  for (const label of ['Services', 'Solutions', 'Projects', 'Insights']) {
    const group = nav.locator('.has-dropdown').filter({ hasText: label });
    const trigger = group.locator(':scope > a');
    await trigger.hover();
    const dropdown = group.locator('.dropdown-menu');
    await expect(dropdown).toBeVisible();
    expect(await dropdown.locator('a').count()).toBeGreaterThan(0);
    for (const link of await dropdown.locator('a').evaluateAll(els => els.map(a => a.getAttribute('href')))) {
      expect(link, `empty dropdown href under ${label}`).toBeTruthy();
    }
  }
});

test('responsive header works at mobile and tablet widths', async ({ page }) => {
  for (const width of [390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(BASE, { waitUntil: 'networkidle' });
    const button = page.locator('.site-header .menu-btn');
    const nav = page.locator('.site-header .nav');
    await expect(button).toBeVisible();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(nav).toBeVisible();

    const insights = nav.locator('.has-dropdown').filter({ hasText: 'Insights' });
    await insights.locator(':scope > a').click();
    await expect(insights.locator('.dropdown-menu')).toBeVisible();
    await expect(insights.locator('.dropdown-menu a', { hasText: 'Tutorial Library' })).toBeVisible();

    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(nav).toBeHidden();
  }
});


test('tablet desktop-site mode keeps desktop navigation available', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveClass(/desktop-site-mode/);
  await expect(page.locator('.site-header .nav')).toBeVisible();
  await expect(page.locator('.site-header .menu-btn')).toBeHidden();
});

test('tutorial filters change visible cards', async ({ page }) => {
  await page.goto(`${BASE}/tutorials.html`, { waitUntil: 'networkidle' });
  const posts = page.locator('.post-grid .post');
  const total = await posts.count();
  expect(total).toBeGreaterThan(10);

  await page.locator('.filter', { hasText: 'Reports' }).click();
  const reportsVisible = await page.locator('.post-grid .post:visible').count();
  expect(reportsVisible).toBeGreaterThan(0);
  expect(reportsVisible).toBeLessThan(total);

  await page.locator('.filter', { hasText: 'AI' }).click();
  const aiVisible = await page.locator('.post-grid .post:visible').count();
  expect(aiVisible).toBeGreaterThan(0);
  expect(aiVisible).toBeLessThan(total);

  await page.locator('.filter', { hasText: 'All Tutorials' }).click();
  expect(await page.locator('.post-grid .post:visible').count()).toBe(total);
});

test('services sections and project detail pages exist', async ({ page }) => {
  for (const anchor of ['development', 'integration', 'reporting', 'ecommerce', 'ai', 'consulting']) {
    await page.goto(`${BASE}/services.html#${anchor}`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator(`#${anchor}`)).toBeVisible();
  }
  for (const path of [
    '/projects/ecommerce-integration.html',
    '/projects/role-center-dashboard.html',
    '/projects/rdlc-reporting-toolkit.html',
    '/projects/api-integration.html'
  ]) {
    const response = await page.request.get(`${BASE}${path}`);
    expect(response.status(), path).toBe(200);
    await page.goto(`${BASE}${path}`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.getByText(/Project transparency/i)).toBeVisible();
  }
});

test('Dynexal AI launcher opens and closes without a page error', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(BASE, { waitUntil: 'networkidle' });
  const launcher = page.locator('#dynexal-ai-launcher');
  const panel = page.locator('#dynexal-ai-panel');
  await expect(launcher).toBeVisible();
  await launcher.click();
  await expect(panel).toBeVisible();
  await expect(page.locator('#dynexal-ai-input')).toBeVisible();
  await page.locator('.ai-close').click();
  await expect(panel).toBeHidden();
  expect(errors, errors.join('\n')).toEqual([]);
});

test('read-only API health and access guards behave correctly', async ({ request }) => {
  const health = await request.get(`${BASE}/api/health`);
  expect(health.status()).toBe(200);
  const healthBody = await health.json();
  expect(healthBody.ok).toBe(true);
  expect(healthBody.service).toBe('dynexal-api');

  const premium = await request.get(`${BASE}/api/premium`);
  expect(premium.status()).toBe(401);

  const payment = await request.get(`${BASE}/api/razorpay`);
  expect(payment.status()).toBe(405);

  const push = await request.get(`${BASE}/api/push-config`);
  expect([200, 503]).toContain(push.status());
  if (push.status() === 200) {
    const pushBody = await push.json();
    expect(pushBody.enabled).toBe(true);
    expect(pushBody.publicKey).toBeTruthy();
  }
});

test('public reviews endpoint returns a valid response', async ({ request }) => {
  const response = await request.get(`${BASE}/api/reviews`);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(Array.isArray(body.reviews)).toBe(true);
});

test('contact page exposes a usable contact path', async ({ page }) => {
  await page.goto(`${BASE}/contact.html`, { waitUntil: 'networkidle' });
  await expect(page.locator('h1').first()).toBeVisible();
  const contactLinks = page.locator('a[href^="mailto:"], a[href*="wa.me"], a[href*="whatsapp"]');
  expect(await contactLinks.count()).toBeGreaterThan(0);
});
