// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "../fixtures";

const description = "When I use < and > in my password, login fails.";

test.describe("Required fields", () => {
  test("whitespace-only-title-is-rejected", async ({
    loginPage,
    boardPage,
    createBugModal,
  }) => {
    // Seed signs in as buggy and opens the board.
    await loginPage.goto();
    await loginPage.login("buggy", "1970beetle");

    // 1. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    // 2. Type "   " into the Title field
    await createBugModal.titleInput.fill("   ");

    // 3. Leave the Owner field as "buggy"
    await expect(createBugModal.ownerInput).toHaveValue("buggy");

    // 4. Type "When I use < and > in my password, login fails." into the Description field
    await createBugModal.descriptionInput.fill(description);

    // 5. Click the Save button
    await createBugModal.saveButton.click();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.validationAlert).toContainText("Title is required.");
  });
});
