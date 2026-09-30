import type { Locator, Page } from '@playwright/test';

export const severityTextColor = {
  HIGH: 'rgb(184, 74, 46)',
  MID: 'rgb(166, 124, 71)',
  LOW: 'rgb(74, 107, 94)',
} as const;

export class CreateBugModal {
  readonly page: Page;
  readonly dialog: Locator;
  readonly titleInput: Locator;
  readonly severitySelect: Locator;
  readonly severityOptions: Locator;
  readonly selectedSeverity: Locator;
  readonly ownerInput: Locator;
  readonly descriptionInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly closeButton: Locator;
  readonly idInput: Locator;
  readonly alert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dialog = page.getByRole('dialog', { name: 'Create bug' });
    this.titleInput = this.dialog.getByRole('textbox', { name: 'Title' });
    this.severitySelect = this.dialog.getByLabel('Severity');
    this.severityOptions = this.severitySelect.getByRole('option');
    this.selectedSeverity = this.severitySelect.locator('option:checked');
    this.ownerInput = this.dialog.getByRole('textbox', { name: 'Owner' });
    this.descriptionInput = this.dialog.getByRole('textbox', { name: 'Description' });
    this.saveButton = this.dialog.getByRole('button', { name: 'Save' });
    this.cancelButton = this.dialog.getByRole('button', { name: 'Cancel' });
    this.closeButton = this.dialog.getByRole('button', { name: 'Close', exact: true });
    this.idInput = this.dialog.getByRole('textbox', { name: 'ID' });
    this.alert = this.dialog.getByRole('alert');
  }

  async fillTitle(title: string) {
    await this.titleInput.fill(title);
  }

  async fillOwner(owner: string) {
    await this.ownerInput.fill(owner);
  }

  async fillDescription(description: string) {
    await this.descriptionInput.fill(description);
  }

  async selectSeverity(severity: 'HIGH' | 'MID' | 'LOW') {
    await this.severitySelect.selectOption(severity);
  }

  async save() {
    await this.saveButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async close() {
    await this.closeButton.click();
  }

  async pressEscape() {
    await this.page.keyboard.press('Escape');
  }

  async clickBackdrop() {
    await this.dialog.click({ position: { x: 8, y: 8 } });
  }
}
