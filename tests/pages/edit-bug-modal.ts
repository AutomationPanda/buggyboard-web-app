import { type Locator, type Page } from "@playwright/test";

export class EditBugModal {
  readonly page: Page;
  readonly dialog: Locator;
  readonly titleInput: Locator;
  readonly severitySelect: Locator;
  readonly ownerInput: Locator;
  readonly descriptionInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dialog = page.getByRole("dialog", { name: /Edit bug #\d+/ });
    this.titleInput = this.dialog.getByRole("textbox", { name: "Title" });
    this.severitySelect = this.dialog.getByLabel("Severity");
    this.ownerInput = this.dialog.getByRole("textbox", { name: "Owner" });
    this.descriptionInput = this.dialog.getByRole("textbox", { name: "Description" });
  }
}
