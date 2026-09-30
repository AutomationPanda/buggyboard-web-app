import type { Locator, Page } from '@playwright/test';

export class EditBugModal {
  readonly page: Page;
  readonly dialog: Locator;
  readonly descriptionInput: Locator;
  readonly stateSelect: Locator;
  readonly selectedState: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dialog = page.getByRole('dialog', { name: /Edit bug/ });
    this.descriptionInput = this.dialog.getByRole('textbox', { name: 'Description' });
    this.stateSelect = this.dialog.getByRole('combobox', { name: 'State' });
    this.selectedState = this.stateSelect.locator('option:checked');
  }
}
