import { test, expect } from '@playwright/test';
import { BuzzPage } from '../pages/BuzzPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('OrangeHRM Buzz', () => {
  test('creates a Buzz post and verifies it appears in the feed', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const buzzPage = new BuzzPage(page);

    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');

    await expect(page).toHaveURL(/\/dashboard\/index$/);

    await buzzPage.navigateToBuzz();
    await expect(page).toHaveURL(/\/buzz\/viewBuzz$/);
    await expect(buzzPage.getBuzzHeading()).toBeVisible();
    await expect(buzzPage.getRecentPostsButton()).toBeVisible();

    await buzzPage.createPost('Excited for testing!');

    await expect(buzzPage.getPostText('Excited for testing!')).toBeVisible();
  });
});
