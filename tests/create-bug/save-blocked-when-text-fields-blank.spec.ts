// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "../fixtures";

test.describe("Required fields", () => {
  test("save-blocked-when-text-fields-blank", async ({
    loginPage,
    boardPage,
    createBugModal,
  }) => {
    // Seed signs in as buggy and opens the board.
    await loginPage.goto();
    await loginPage.login("buggy", "1970beetle");
    await boardPage.waitForBugsLoaded();

    const rowCount = await boardPage.bugRows.count();

    // 1. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    // 2. Clear the Owner field
    await createBugModal.ownerInput.fill("");

    // 3. Leave Title and Description empty
    await expect(createBugModal.titleInput).toHaveValue("");
    await expect(createBugModal.descriptionInput).toHaveValue("");

    // 4. Click the Save button
    await createBugModal.saveButton.click();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.validationAlert).toContainText("Title is required.");
    await expect(createBugModal.validationAlert).toContainText("Owner is required.");
    await expect(createBugModal.validationAlert).toContainText("Description is required.");
    await expect(boardPage.bugRows).toHaveCount(rowCount);
  });
});
