import type { Locator, Page } from '@playwright/test';

/**
 * A tool's button, made reachable: tools of a group (2026-12-13) sit in its panel, and a group or a
 * tool may have moved into the ☰ menu on a narrow screen. Opens what is needed and returns the button.
 */
export async function revealTool(page: Page, id: string): Promise<Locator> {
  const button = page.locator(`#tool-${id}`);
  if (await button.isVisible()) return button;
  const menuButton = page.locator('#toolbarMenuButton');
  const group = page.locator(`.toolbar__group:has(#tool-${id})`);
  const inMenu = await page.locator(`#toolbarMenu #tool-${id}`).count() > 0;
  if (inMenu && await page.locator('#toolbarMenu').isHidden()) await menuButton.click();
  if (await group.count() > 0 && await button.isHidden()) await group.locator('.toolbar__group-button').click();
  return button;
}

/** Runs a tool by its button, wherever it is. */
export async function useTool(page: Page, id: string): Promise<void> {
  await (await revealTool(page, id)).click();
}
