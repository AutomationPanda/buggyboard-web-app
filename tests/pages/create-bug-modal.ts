import { type Locator, type Page } from "@playwright/test";

export class CreateBugModal {
  readonly page: Page;
  readonly dialog: Locator;
  readonly titleInput: Locator;
  readonly severitySelect: Locator;
  readonly severityOptions: Locator;
  readonly ownerInput: Locator;
  readonly descriptionInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly closeButton: Locator;
  readonly validationAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dialog = page.getByRole("dialog", { name: "Create bug" });
    this.titleInput = this.dialog.getByRole("textbox", { name: "Title" });
    this.severitySelect = this.dialog.getByLabel("Severity");
    this.severityOptions = this.severitySelect.getByRole("option");
    this.ownerInput = this.dialog.getByRole("textbox", { name: "Owner" });
    this.descriptionInput = this.dialog.getByRole("textbox", { name: "Description" });
    this.saveButton = this.dialog.getByRole("button", { name: "Save" });
    this.cancelButton = this.dialog.getByRole("button", { name: "Cancel" });
    this.closeButton = this.dialog.getByRole("button", { name: "Close", exact: true });
    this.validationAlert = this.dialog.getByRole("alert");
  }

  async selectSeverity(label: "HIGH" | "MID" | "LOW") {
    await this.severitySelect.selectOption({ label });
  }

  async clickBackdrop() {
    await this.dialog.click({ position: { x: 8, y: 8 } });
  }

  async pressEscape() {
    await this.page.keyboard.press("Escape");
  }
}
