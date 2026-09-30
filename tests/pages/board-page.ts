import type { Locator, Page } from '@playwright/test';

export class BoardPage {
  readonly page: Page;
  readonly bugTable: Locator;
  readonly newBugButton: Locator;
  readonly bugEntries: Locator;

  constructor(page: Page) {
    this.page = page;
    this.bugTable = page.getByRole('table', { name: 'Bugs' });
    this.newBugButton = page.getByRole('button', { name: 'New Bug' });
    this.bugEntries = this.bugTable.locator('tbody').getByRole('button');
  }

  async openNewBug() {
    await this.newBugButton.click();
  }

  async openBug(title: string) {
    await this.bugEntries.filter({ hasText: title }).click();
  }
}
