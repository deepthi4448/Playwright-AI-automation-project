import { test, expect } from '@playwright/test';

test('using codegen', async ({ page }) => {
  await page.goto('https://www.playwrightautomation.com/practice.html');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});
