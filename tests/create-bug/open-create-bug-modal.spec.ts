// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "../fixtures";

test.describe("Opening the create-bug modal", () => {
  test("open-create-bug-modal", async ({ loginPage, boardPage, createBugModal }) => {
    // Seed signs in as buggy and opens the board.
    await loginPage.goto();
    await loginPage.login("buggy", "1970beetle");

    // 1. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.titleInput).toBeVisible();
    await expect(createBugModal.severitySelect).toBeVisible();
    await expect(createBugModal.ownerInput).toBeVisible();
    await expect(createBugModal.descriptionInput).toBeVisible();
    await expect(createBugModal.saveButton).toBeVisible();
    await expect(createBugModal.cancelButton).toBeVisible();
    await expect(createBugModal.closeButton).toBeVisible();
  });
});
