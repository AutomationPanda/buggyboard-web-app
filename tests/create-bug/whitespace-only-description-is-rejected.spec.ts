// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "../fixtures";

const title = "Login fails with <plan-blank-description>";

test.describe("Required fields", () => {
  test("whitespace-only-description-is-rejected", async ({
    loginPage,
    boardPage,
    createBugModal,
  }) => {
    // Seed signs in as buggy and opens the board.
    await loginPage.goto();
    await loginPage.login("buggy", "1970beetle");

    // 1. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    // 2. Type "Login fails with <plan-blank-description>" into the Title field
    await createBugModal.titleInput.fill(title);

    // 3. Leave the Owner field as "buggy"
    await expect(createBugModal.ownerInput).toHaveValue("buggy");

    // 4. Type "   " into the Description field
    await createBugModal.descriptionInput.fill("   ");

    // 5. Click the Save button
    await createBugModal.saveButton.click();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.validationAlert).toContainText("Description is required.");
    await expect(boardPage.bugsTable).not.toContainText(title);
  });
});
