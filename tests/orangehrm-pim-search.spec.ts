import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';

test.describe('OrangeHRM PIM employee search', () => {
  test('searches for an employee by name', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const pimPage = new PIMPage(page);

    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await expect(page).toHaveURL(/\/dashboard\/index$/);

    await dashboardPage.navigateToPIM();
    await expect(page).toHaveURL(/\/pim\/viewEmployeeList$/);
    await expect(pimPage.getEmployeeInformationHeading()).toBeVisible();

    await pimPage.searchEmployee('James', 'James Butler');

    await expect(pimPage.getEmployeeRow('James Butler')).toBeVisible();
  });
});
