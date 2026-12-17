import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('OrangeHRM logout', () => {
  test('returns to the login page after logging out', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');

    await expect(page).toHaveURL(/\/dashboard\/index$/);
    await dashboardPage.openProfileMenu();
    await dashboardPage.logout();

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(loginPage.getLoginHeading()).toBeVisible();
    await expect(loginPage.getUsernameInput()).toBeVisible();
  });
});
