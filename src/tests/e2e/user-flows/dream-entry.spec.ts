import { test, expect } from '@playwright/test';

test('user can record a dream and see interpretation', async ({ page }) => {
  await page.goto('http://localhost');

  await page.fill('textarea[placeholder*="Describe everything"]', 'I was flying over an endless purple ocean under a glowing moon...');
  await page.click('button:has-text("Interpret This Dream")');

  await expect(page.locator('text=spiritual ascension')).toBeVisible({ timeout: 30000 });
  await expect(page.locator('text=Isaiah 40:31')).toBeVisible();
});
