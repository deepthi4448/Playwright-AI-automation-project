import { type Locator, type Page } from '@playwright/test';

export class BuzzPage {
  private readonly buzzSidePanelLink: Locator;
  private readonly buzzHeading: Locator;
  private readonly recentPostsButton: Locator;
  private readonly postInput: Locator;
  private readonly postButton: Locator;

  constructor(private readonly page: Page) {
    this.buzzSidePanelLink = page.getByRole('link', { name: 'Buzz', exact: true });
    this.buzzHeading = page.getByRole('heading', { name: 'Buzz', level: 6 });
    this.recentPostsButton = page.getByRole('button', { name: 'Most Recent Posts' });
    this.postInput = page.getByRole('textbox', { name: "What's on your mind?" });
    this.postButton = page.getByRole('button', { name: 'Post', exact: true });
  }

  async navigateToBuzz(): Promise<void> {
    await this.buzzSidePanelLink.click();
  }

  async createPost(message: string): Promise<void> {
    await this.postInput.fill(message);
    await this.postButton.click();
  }

  getBuzzHeading(): Locator {
    return this.buzzHeading;
  }

  getRecentPostsButton(): Locator {
    return this.recentPostsButton;
  }

  getPostText(message: string): Locator {
    return this.page.getByText(message, { exact: true }).first();
  }
}
