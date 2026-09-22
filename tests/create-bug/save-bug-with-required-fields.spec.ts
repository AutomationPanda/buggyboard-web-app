// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "../fixtures";

const title = `Login fails with <plan-save> ${crypto.randomUUID()}`;
const description = "When I use < and > in my password, login fails.";

test.describe("Saving a bug", () => {
  test("save-bug-with-required-fields", async ({
    loginPage,
    boardPage,
    createBugModal,
    editBugModal,
  }) => {
    // Seed signs in as buggy and opens the board.
    await loginPage.goto();
    await loginPage.login("buggy", "1970beetle");

    // 1. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    // 2. Type a unique title that begins with "Login fails with <plan-save>" into the Title field
    await createBugModal.titleInput.fill(title);

    // 3. Select "HIGH" in the Severity dropdown
    await createBugModal.selectSeverity("HIGH");

    // 4. Leave the Owner field as "buggy"
    await expect(createBugModal.ownerInput).toHaveValue("buggy");

    // 5. Type "When I use < and > in my password, login fails." into the Description field
    await createBugModal.descriptionInput.fill(description);

    // 6. Click the Save button
    await createBugModal.saveButton.click();

    await expect(createBugModal.dialog).toBeHidden();
    await expect(boardPage.bugRow(title)).toBeVisible();
    await expect(boardPage.severityCell(title)).toHaveText("HIGH");
    await expect(boardPage.ownerCell(title)).toHaveText("buggy");
    await expect(boardPage.idCell(title)).toHaveText(/^\d+$/);

    // 7. Click the new row with that title
    await boardPage.bugRow(title).click();

    await expect(editBugModal.titleInput).toHaveValue(title);
    await expect(editBugModal.severitySelect).toHaveValue("high");
    await expect(editBugModal.ownerInput).toHaveValue("buggy");
    await expect(editBugModal.descriptionInput).toHaveValue(description);
  });
});
