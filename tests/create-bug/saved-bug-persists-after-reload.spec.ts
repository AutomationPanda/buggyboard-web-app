// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "../fixtures";

const title = `Login fails with <plan-reload> ${crypto.randomUUID()}`;

test.describe("Saving a bug", () => {
  test("saved-bug-persists-after-reload", async ({
    loginPage,
    boardPage,
    createBugModal,
  }) => {
    // Seed signs in as buggy and opens the board.
    await loginPage.goto();
    await loginPage.login("buggy", "1970beetle");

    // 1. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    // 2. Type a unique title that begins with "Login fails with <plan-reload>" into the Title field
    await createBugModal.titleInput.fill(title);

    // 3. Select "MID" in the Severity dropdown
    await createBugModal.selectSeverity("MID");

    // 4. Type "Still here after refresh." into the Description field
    await createBugModal.descriptionInput.fill("Still here after refresh.");

    // 5. Click the Save button
    await createBugModal.saveButton.click();

    await expect(boardPage.bugRow(title)).toBeVisible();
    await expect(boardPage.severityCell(title)).toHaveText("MID");
    await expect(boardPage.ownerCell(title)).toHaveText("buggy");

    // 6. Note the numeric ID on that row
    await expect(boardPage.idCell(title)).toHaveText(/^\d+$/);
    const id = (await boardPage.idCell(title).textContent())?.trim();

    // 7. Reload the page
    await boardPage.reload();

    await expect(boardPage.logoutButton).toBeVisible();
    await expect(boardPage.idCell(title)).toHaveText(id ?? "");
    await expect(boardPage.severityCell(title)).toHaveText("MID");
    await expect(boardPage.bugRow(title)).toContainText(title);
    await expect(boardPage.ownerCell(title)).toHaveText("buggy");
  });
});
