import { type Locator, type Page } from '@playwright/test';

export class PIMPage {
  private readonly employeeInformationHeading: Locator;
  private readonly employeeNameInput: Locator;
  private readonly searchButton: Locator;

  constructor(private readonly page: Page) {
    this.employeeInformationHeading = page.getByRole('heading', {
      name: 'Employee Information',
    });
    this.employeeNameInput = page
      .getByRole('textbox', { name: 'Type for hints...' })
      .first();
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
  }

  async searchEmployee(name: string, suggestedName: string): Promise<void> {
    await this.employeeNameInput.fill(name);
    await this.page.getByRole('option', { name: suggestedName, exact: true }).click();
    await this.searchButton.click();
  }

  getEmployeeInformationHeading(): Locator {
    return this.employeeInformationHeading;
  }

  getEmployeeRow(name: string): Locator {
    return this.page.getByRole('row').filter({ hasText: name });
  }
}
