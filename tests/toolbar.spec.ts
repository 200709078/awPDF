import { expect, test, type Page } from '@playwright/test';
import { makePdf } from './helpers/make-pdf.mjs';
import { revealTool, useTool } from './helpers/toolbar';

const PHONE = { width: 360, height: 640 };
// A class board's screen: every tool fits on the row there.
const WIDE = { width: 1920, height: 1080 };

async function openPdf(page: Page) {
  await page.locator('#pdfInput').setInputFiles({ name: 'deneme.pdf', mimeType: 'application/pdf', buffer: makePdf() });
  await expect(page.locator('#pageStatus')).toHaveText('1 / 3');
}

const toolbar = (page: Page) => page.locator('#toolbar');
const menu = (page: Page) => page.locator('#toolbarMenu');
const toggle = (page: Page) => page.locator('#toolbarMenuButton');

async function expectOneLine(page: Page) {
  const { scrollWidth, clientWidth, top, bottom } = await toolbar(page).evaluate(element => {
    const row = element.getBoundingClientRect();
    return { scrollWidth: element.scrollWidth, clientWidth: element.clientWidth, top: row.top, bottom: row.bottom };
  });
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  for (const box of await toolbar(page).locator(':scope > :visible').evaluateAll(items => items.filter(item => item.id !== 'toolbarMenu').map(item => item.getBoundingClientRect().toJSON()))) {
    expect(box.top).toBeGreaterThanOrEqual(top);
    expect(box.bottom).toBeLessThanOrEqual(bottom);
    expect(box.right).toBeLessThanOrEqual(clientWidth);
  }
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('geniş ekranda bütün düğmeler ve gruplar sırada; menüde yalnız Hakkında', async ({ page }) => {
  await page.setViewportSize(WIDE);
  await openPdf(page);
  // ☰ hep görünür: Hakkında her zaman menünün sonunda (kullanıcı kararı, 2026-11-10).
  await expect(toggle(page)).toBeVisible();
  await expect(menu(page).locator(':scope > button')).toHaveCount(1);
  await expect(menu(page).locator('#tool-about')).toHaveCount(1);
  // 9 tek araç ve ☰; dört grup (2026-12-13, awCELL'deki gibi).
  await expect(toolbar(page).locator(':scope > .toolbar__button:visible')).toHaveCount(10);
  await expect(toolbar(page).locator(':scope > .toolbar__group:visible')).toHaveCount(4);
  const row = await toolbar(page).locator(':scope > :visible').evaluateAll(items => items.map(item => item.id));
  expect(row).toEqual([
    'tool-open', 'tool-sidePanel', 'tool-previousPage', 'tool-nextPage', 'tool-fullscreen', 'tool-search', 'tool-annotate',
    'tool-recent', 'group-zoom', 'group-view', 'group-convert', 'group-document', 'tool-closeTab', 'pageStatus', 'toolbarMenuButton',
  ]);
  await expect(page.locator('.toolbar__label:visible')).toHaveCount(0);
  await expectOneLine(page);
});

test('dar ekranda satır kaymaz, sığmayanlar menüde simge ve adıyla durur', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await openPdf(page);
  await expectOneLine(page);
  await expect(page.locator('#pageStatus')).toBeVisible();
  // The order stays: the first tools on the row, the rest in the menu.
  await expect(toolbar(page).locator(':scope > .toolbar__button:visible').first()).toHaveId('tool-open');
  await expect(page.locator('#toolbar > #tool-previousPage')).toBeVisible();
  await expect(page.locator('#toolbar > #tool-nextPage')).toBeVisible();
  await expect(menu(page).locator('#tool-search')).toHaveCount(1);

  await expect(menu(page)).toBeHidden();
  await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle(page)).toHaveAttribute('aria-label', 'Diğer Araçlar');
  await expect(toggle(page).locator('path')).toHaveCount(3);
  await toggle(page).click();
  await expect(menu(page)).toBeVisible();
  await expect(toggle(page)).toHaveAttribute('aria-expanded', 'true');
  // Open, the button is a cross that closes the menu.
  await expect(toggle(page)).toHaveAttribute('aria-label', 'Menüyü Kapat');
  await expect(toggle(page).locator('path')).toHaveCount(2);
  // A group in the menu is a heading with its name that opens its tools in place.
  const zoomGroup = menu(page).locator('#group-zoom-button');
  await expect(zoomGroup).toContainText('Yakınlaştırma');
  await zoomGroup.click();
  await expect(menu(page)).toBeVisible();
  const zoomIn = menu(page).locator('#tool-zoomIn');
  await expect(zoomIn.locator('svg')).toBeVisible();
  await expect(zoomIn).toContainText('Yakınlaştır');
  const box = (await menu(page).boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(PHONE.width);
  expect(box.y + box.height).toBeLessThanOrEqual(PHONE.height);
});

test('menüdeki araç çalışır ve menü kapanır; durumlar menüde de görünür', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await openPdf(page);
  await expect(menu(page).locator('#tool-singlePage')).toHaveAttribute('aria-pressed', 'false');
  await (await revealTool(page, 'singlePage')).click();
  await expect(menu(page)).toBeHidden();
  await expect(toggle(page)).toHaveAttribute('aria-label', 'Diğer Araçlar');
  await toggle(page).click();
  // The group's heading shows that one of its tools is on; opened again it starts closed.
  await expect(menu(page).locator('#group-view-button')).toHaveClass(/has-state/);
  await expect(menu(page).locator('#group-view-panel')).toBeHidden();
  await menu(page).locator('#group-view-button').click();
  await expect(menu(page).locator('#tool-singlePage')).toHaveAttribute('aria-pressed', 'true');
  await expect(menu(page).locator('#tool-twoPages')).toBeEnabled();
});

test('menü dışına dokununca ve Esc ile kapanır, açık kalmaz', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await openPdf(page);
  await toggle(page).click();
  await page.locator('#viewerContainer').click({ position: { x: 20, y: 400 } });
  await expect(menu(page)).toBeHidden();
  await expect(toggle(page).locator('path')).toHaveCount(3);
  await toggle(page).click();
  await page.keyboard.press('Escape');
  await expect(menu(page)).toBeHidden();
  await expect(toggle(page)).toBeFocused();
  await expect(toggle(page).locator('path')).toHaveCount(3);
  await toggle(page).click();
  await toggle(page).click();
  await expect(menu(page)).toBeHidden();
  await expect(toggle(page)).toHaveAttribute('aria-label', 'Diğer Araçlar');
});

test('ekran genişleyince düğmeler sıraya döner, daralınca yine menüye geçer', async ({ page }) => {
  await page.setViewportSize(WIDE);
  await openPdf(page);
  await page.setViewportSize(PHONE);
  await expect(toggle(page)).toBeVisible();
  await expect(menu(page).locator('#tool-print')).toHaveCount(1);
  await page.setViewportSize(WIDE);
  await expect(menu(page).locator(':scope > button')).toHaveCount(1);
  await expect(page.locator('#toolbar > #group-document')).toBeVisible();
  await expectOneLine(page);
});

test('sayfa bilgisi uzayınca satır yine taşmaz', async ({ page }) => {
  await page.setViewportSize({ width: 372, height: 640 });
  await openPdf(page);
  await useTool(page, 'twoPages');
  await expect(page.locator('#pageStatus')).toHaveText('1-2 / 3');
  await expectOneLine(page);
});

test('PDF açılmadan önce de satır taşmaz', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await expectOneLine(page);
  await expect(toggle(page)).toBeVisible();
});

test.describe('gruplar', () => {
  test('grup düğmesi altında açılır; seçilen araç çalışır, pencere kapanır, düğme son aracı gösterir', async ({ page }) => {
    await page.setViewportSize(WIDE);
    await openPdf(page);
    const button = page.locator('#group-view-button');
    const panel = page.locator('#group-view-panel');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();
    await button.click();
    await expect(panel).toBeVisible();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    // Under its button, on screen, with each tool's name.
    const box = (await panel.boundingBox())!;
    const under = (await button.boundingBox())!;
    expect(box.y).toBeGreaterThanOrEqual(under.y + under.height);
    expect(box.x + box.width).toBeLessThanOrEqual(WIDE.width);
    await expect(panel.locator('#tool-twoPages')).toContainText('İki Sayfa Görünümü');
    const icon = await panel.locator('#tool-twoPages svg').innerHTML();
    await panel.locator('#tool-twoPages').click();
    await expect(panel).toBeHidden();
    await expect(page.locator('#pageStatus')).toHaveText('1-2 / 3');
    await expect(button.locator('svg:not(.toolbar__caret)')).toHaveJSProperty('innerHTML', icon);
    await expect(button).toHaveClass(/has-state/);
  });

  test('aynı anda tek grup açık; dışarıya dokununca ve Esc ile kapanır', async ({ page }) => {
    await page.setViewportSize(WIDE);
    await openPdf(page);
    await page.locator('#group-zoom-button').click();
    await expect(page.locator('#group-zoom-panel')).toBeVisible();
    await page.locator('#group-document-button').click();
    await expect(page.locator('#group-zoom-panel')).toBeHidden();
    await expect(page.locator('#group-document-panel')).toBeVisible();
    await page.locator('#viewerContainer').click({ position: { x: 20, y: 400 } });
    await expect(page.locator('#group-document-panel')).toBeHidden();
    await page.locator('#group-convert-button').click();
    await page.keyboard.press('Escape');
    await expect(page.locator('#group-convert-panel')).toBeHidden();
    await expect(page.locator('#group-convert-button')).toBeFocused();
    // The same button closes it as well.
    await page.locator('#group-zoom-button').click();
    await page.locator('#group-zoom-button').click();
    await expect(page.locator('#group-zoom-panel')).toBeHidden();
  });

  test('belge yokken işi kalmayan grup kapalı, dönüştürme açık', async ({ page }) => {
    await page.setViewportSize(WIDE);
    await expect(page.locator('#group-zoom-button')).toBeDisabled();
    await expect(page.locator('#group-view-button')).toBeEnabled();
    await expect(page.locator('#group-convert-button')).toBeEnabled();
    await page.locator('#group-convert-button').click();
    await expect(page.locator('#tool-wordToPdf')).toBeEnabled();
    await expect(page.locator('#tool-pdfToWord')).toBeDisabled();
  });

  test('menüdeki gruplar yerinde açılır, aynı anda bir tanesi', async ({ page }) => {
    await page.setViewportSize(PHONE);
    await openPdf(page);
    await toggle(page).click();
    await menu(page).locator('#group-zoom-button').click();
    await expect(menu(page).locator('#group-zoom-panel')).toBeVisible();
    await menu(page).locator('#group-document-button').click();
    await expect(menu(page).locator('#group-zoom-panel')).toBeHidden();
    await expect(menu(page).locator('#group-document-panel')).toBeVisible();
    // The tools sit below their heading, inside the menu.
    const heading = (await menu(page).locator('#group-document-button').boundingBox())!;
    const print = (await menu(page).locator('#tool-print').boundingBox())!;
    expect(print.y).toBeGreaterThan(heading.y);
    await menu(page).locator('#tool-print').click();
    await expect(menu(page)).toBeHidden();
  });
});

test.describe('belgedeki bağlantılar üstteki düğmelerin dokunuşunu almaz', () => {
  test.use({ hasTouch: true });
  // pdf.js gives each link a rising z-index, so 25 links below the page come first and lift the
  // ten rows that cover most of the page above 20, the menu's own.
  const linkedPdf = () => makePdf({
    pages: 3,
    links: [
      ...Array.from({ length: 25 }, () => ({ page: 0, toPage: 1, row: 30 })),
      ...Array.from({ length: 10 }, (_, row) => ({ page: 0, toPage: 2, row })),
    ],
  });

  /** Points of `selector`'s elements that lie over a link; each must hit the element itself. */
  const hitsOverLinks = (page: Page, selector: string) => page.evaluate(selected => {
    const links = [...document.querySelectorAll('.linkAnnotation')].map(link => link.getBoundingClientRect());
    return [...document.querySelectorAll<HTMLElement>(selected)].filter(element => element.offsetParent !== null).flatMap(element => {
      // Only the part on screen: a long menu scrolls, and its hidden end may lie over a link.
      const shown = element.closest('#toolbarMenu')?.getBoundingClientRect() ?? new DOMRect(0, 0, innerWidth, innerHeight);
      const full = element.getBoundingClientRect();
      const top = Math.max(full.top, shown.top);
      const bottom = Math.min(full.bottom, shown.bottom);
      if (bottom <= top) return [];
      const box = { left: full.left, right: full.right, top, bottom };
      const link = links.find(area => area.left < box.right && area.right > box.left && area.top < box.bottom && area.bottom > box.top);
      if (!link) return [];
      const x = (Math.max(box.left, link.left) + Math.min(box.right, link.right)) / 2;
      const y = (Math.max(box.top, link.top) + Math.min(box.bottom, link.bottom)) / 2;
      return [{ x, y, hit: element.contains(document.elementFromPoint(x, y)) }];
    });
  }, selector);

  test('menü maddesine dokununca arkadaki bağlantı değil, madde çalışır', async ({ page }) => {
    await page.setViewportSize(PHONE);
    await page.locator('#pdfInput').setInputFiles({ name: 'baglanti.pdf', mimeType: 'application/pdf', buffer: linkedPdf() });
    await expect(page.locator('#pageStatus')).toHaveText('1 / 3');
    await expect(page.locator('.linkAnnotation')).toHaveCount(35);
    await toggle(page).click();
    await menu(page).locator('#group-zoom-button').click();
    const points = await hitsOverLinks(page, '#toolbarMenu button');
    expect(points.length).toBeGreaterThan(3);
    expect(points.every(point => point.hit)).toBe(true);

    const zoom = (await hitsOverLinks(page, '#toolbarMenu #tool-zoomIn'))[0];
    const client = await page.context().newCDPSession(page);
    await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: zoom.x, y: zoom.y }] });
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect(menu(page)).toBeHidden();
    await page.waitForTimeout(400);
    await expect(page.locator('#pageStatus')).toHaveText('1 / 3');
  });

  test('dar ekrandaki sayfa paneli ve sunumdan çıkış düğmesi de bağlantıların üstündedir', async ({ page }) => {
    await page.setViewportSize(PHONE);
    await page.locator('#pdfInput').setInputFiles({ name: 'baglanti.pdf', mimeType: 'application/pdf', buffer: linkedPdf() });
    await expect(page.locator('.linkAnnotation')).toHaveCount(35);
    await page.locator('#tool-sidePanel').click();
    await expect(page.locator('#sidePanel')).toBeVisible();
    await page.waitForTimeout(400);
    const thumbnails = await hitsOverLinks(page, '.thumbnail');
    expect(thumbnails.length).toBeGreaterThan(0);
    expect(thumbnails.every(point => point.hit)).toBe(true);
    await page.locator('#tool-sidePanel').click();

    await page.evaluate(() => { document.querySelector<HTMLElement>('#presentationExit')!.hidden = false; });
    const exit = await page.locator('#presentationExit').evaluate(button => {
      const box = button.getBoundingClientRect();
      return button.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2));
    });
    expect(exit).toBe(true);
  });
});
