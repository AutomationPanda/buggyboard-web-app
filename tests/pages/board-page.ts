import { type Locator, type Page } from "@playwright/test";

export class BoardPage {
  readonly page: Page;
  readonly logoutButton: Locator;
  readonly newBugButton: Locator;
  readonly bugsTable: Locator;
  readonly bugRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logoutButton = page.getByRole("button", { name: "Logout" });
    this.newBugButton = page.getByRole("button", { name: "New Bug" });
    this.bugsTable = page.getByRole("table", { name: "Bugs" });
    this.bugRows = this.bugsTable.locator("tbody").getByRole("button");
  }

  bugRow(title: string): Locator {
    return this.bugRows.filter({ hasText: title });
  }

  idCell(title: string): Locator {
    return this.bugRow(title).getByRole("cell").nth(0);
  }

  severityCell(title: string): Locator {
    return this.bugRow(title).getByRole("cell").nth(1);
  }

  ownerCell(title: string): Locator {
    return this.bugRow(title).getByRole("cell").nth(3);
  }

  async reload() {
    await this.page.reload();
  }

  async waitForBugsLoaded() {
    await this.bugsTable.getByText("Loading…").waitFor({ state: "hidden" });
  }
}
