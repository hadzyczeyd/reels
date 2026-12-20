// shots.mjs: screenshots of the new site and the demo workspace for the Z-One demo v2.
//   $env:ZONE_DEMO_EMAIL = "..."; $env:ZONE_DEMO_PASSWORD = "..."; node shots.mjs [only-name-prefix]
// Site: 1920x1080 at deviceScaleFactor 2, reduced motion (every reveal in its final state), plus an iPhone.
// Platform: the City Auto Care demo workspace (example data). Credentials only from the environment.
import { chromium, devices } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = process.env.ZONE_BASE ?? 'http://localhost:3100';
const WS = '/app/demo-studio';
const only = process.argv[2] ?? '';
const OUT = new URL('./shots/', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const desktop = { viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2, reducedMotion: 'reduce', colorScheme: 'dark' };

async function settle(page) {
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Hide the dev-only Next.js badge and the scroll meter's live number from shots.
    const s = document.createElement('style');
    s.textContent = 'nextjs-portal{display:none!important}';
    document.head.appendChild(s);
  });
  await page.waitForTimeout(500);
}

/** Scroll so the element whose text matches sits `offset` px below the top, then shoot the viewport. */
async function shootAt(page, name, { text, selector, offset = 120 } = {}) {
  if (only && !name.startsWith(only)) return;
  if (selector || text) {
    const loc = selector ? page.locator(selector).first() : page.getByText(text, { exact: false }).first();
    await loc.waitFor({ state: 'attached', timeout: 15000 });
    await loc.evaluate((el, off) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off, behavior: 'instant' }), offset);
  } else {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  }
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}${name}.png` });
  console.log('shot', name);
}

async function open(ctx, path) {
  const page = await ctx.newPage();
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' });
  await settle(page);
  return page;
}

// ---- The site ----------------------------------------------------------------------------------------
{
  const ctx = await browser.newContext(desktop);
  let p = await open(ctx, '/');
  await shootAt(p, 'site_hero_en');
  await shootAt(p, 'site_offer', { selector: '#offer', offset: 40 });
  await shootAt(p, 'site_offer_prices', { selector: '#offer dl', offset: 380 });
  await shootAt(p, 'site_process', { selector: '#process', offset: 40 });
  await shootAt(p, 'site_process_steps', { selector: '#process ol', offset: 520 });
  await shootAt(p, 'site_footer', { selector: 'footer', offset: 0 });
  for (const l of ['bs', 'de']) {
    p = await open(ctx, `/${l}`);
    await shootAt(p, `site_hero_${l}`);
  }
  p = await open(ctx, '/usluge');
  await shootAt(p, 'site_services');
  await shootAt(p, 'site_services_list', { selector: 'main ol', offset: 100 });
  await shootAt(p, 'site_services_included', { text: 'Included with every website', offset: 90 });
  await shootAt(p, 'site_services_secondary', { text: 'Web app development', offset: 260 });
  p = await open(ctx, '/usluge/web-stranice-po-mjeri');
  await shootAt(p, 'site_service_custom');
  await shootAt(p, 'site_service_custom_included', { text: 'Designed for you', offset: 260 });
  p = await open(ctx, '/usluge/redizajn');
  await shootAt(p, 'site_service_redesign');
  await shootAt(p, 'site_service_redesign_google', { text: 'Nothing lost on Google', offset: 360 });
  p = await open(ctx, '/platform');
  await shootAt(p, 'site_platform_hero');
  await shootAt(p, 'site_platform_ai', { selector: '#ai', offset: 40 });
  await shootAt(p, 'site_platform_ai_spread', { text: 'An assistant inside the platform', offset: 300 });
  await shootAt(p, 'site_platform_pricing', { selector: '#pricing', offset: 40 });
  await shootAt(p, 'site_platform_pricing_cards', { text: 'With a website', offset: 140 });
  await ctx.close();
}
{
  const ctx = await browser.newContext({ ...devices['iPhone 13'], reducedMotion: 'reduce' });
  const p = await open(ctx, '/');
  await shootAt(p, 'site_mobile_home');
  await ctx.close();
}

// ---- The platform (demo workspace, example data) -----------------------------------------------------
if (!only || only.startsWith('app')) {
  const email = process.env.ZONE_DEMO_EMAIL, password = process.env.ZONE_DEMO_PASSWORD;
  if (!email || !password) throw new Error('Set ZONE_DEMO_EMAIL and ZONE_DEMO_PASSWORD for the platform shots.');
  const ctx = await browser.newContext({ ...desktop, reducedMotion: 'no-preference' });
  const login = await open(ctx, '/login');
  await login.getByLabel('Email').fill(email);
  await login.getByLabel('Password').fill(password);
  await login.getByRole('button', { name: 'Sign in' }).click();
  await login.waitForURL(/\/app/, { timeout: 30000 });
  await login.close();

  let p = await open(ctx, `${WS}`);
  // The first-visit welcome card: close it, so the dashboard shows the week.
  for (const name of [/close/i, /got it/i, /skip/i, /dismiss/i, /later/i]) {
    const b = p.getByRole('button', { name }).first();
    if (await b.isVisible().catch(() => false)) {
      await b.click().catch(() => {});
      await p.waitForTimeout(400);
      break;
    }
  }
  await p.keyboard.press('Escape').catch(() => {});
  await p.waitForTimeout(300);
  await shootAt(p, 'app_dashboard');
  p = await open(ctx, `${WS}/leads`);
  await shootAt(p, 'app_leads');
  // The workspace switcher, open.
  await p.locator('aside button').first().click().catch(() => {});
  await p.waitForTimeout(500);
  await shootAt(p, 'app_switcher');
  p = await open(ctx, `${WS}/leads?view=board`);
  await shootAt(p, 'app_board');
  p = await open(ctx, `${WS}/leads`);
  const amra = p.getByText('Amra Karić').first();
  await amra.click();
  await p.waitForURL(/\/leads\/[0-9a-f-]{36}/, { timeout: 20000 });
  await settle(p);
  await shootAt(p, 'app_lead');
  for (const [name, path] of [
    ['app_bookings', '/bookings'],
    ['app_tasks', '/tasks'],
    ['app_roles', '/team/roles'],
    ['app_chat', '/team/chat'],
    ['app_marketing', '/marketing'],
    ['app_links', '/marketing/links'],
    ['app_analytics', '/analytics'],
    ['app_ai_agents', '/settings/ai-agents'],
    ['app_knowledge', '/settings/knowledge'],
    ['app_automations', '/settings/automations'],
    ['app_developers', '/settings/developers'],
  ]) {
    p = await open(ctx, `${WS}${path}`);
    // The local addresses on the AI agents and developers pages show as the production address.
    await p.evaluate(() => {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeValue = n.nodeValue.replace(/http:\/\/localhost:\d+/g, 'https://z-one.dev');
      for (const i of document.querySelectorAll('input')) i.value = i.value.replace(/http:\/\/localhost:\d+/g, 'https://z-one.dev');
    });
    await shootAt(p, name);
  }
  await ctx.close();

  // The public booking page, as a customer sees it.
  const pub = await browser.newContext({ ...desktop, colorScheme: 'light' });
  p = await open(pub, `/b/${process.env.ZONE_BOOKING_ID ?? 'bk_SH_P0YvtBCOuVKin'}`);
  await shootAt(p, 'app_booking_public');
  await pub.close();
}

await browser.close();
console.log('done ->', OUT);
