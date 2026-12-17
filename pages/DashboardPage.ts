import { type Locator, type Page } from '@playwright/test';

export class DashboardPage {
  private readonly pimLink: Locator;
  private readonly profilePicture: Locator;
  private readonly logoutMenuItem: Locator;

  constructor(page: Page) {
    const banner = page.getByRole('banner');
    this.pimLink = page.getByRole('link', { name: 'PIM', exact: true });
    this.profilePicture = banner.getByRole('img', { name: 'profile picture' });
    this.logoutMenuItem = page.getByRole('menuitem', { name: 'Logout' });
  }

  async navigateToPIM(): Promise<void> {
    await this.pimLink.click();
  }

  async openProfileMenu(): Promise<void> {
    await this.profilePicture.click();
  }

  async logout(): Promise<void> {
    await this.logoutMenuItem.click();
  }
}
