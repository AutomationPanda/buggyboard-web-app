// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "../fixtures";

test.describe("Opening the create-bug modal", () => {
  test("modal-defaults-owner-and-severity", async ({
    loginPage,
    boardPage,
    createBugModal,
  }) => {
    // Seed signs in as buggy and opens the board.
    await loginPage.goto();
    await loginPage.login("buggy", "1970beetle");

    // 1. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    await expect(createBugModal.titleInput).toHaveValue("");
    await expect(createBugModal.titleInput).toBeFocused();
    await expect(createBugModal.descriptionInput).toHaveValue("");
    await expect(createBugModal.ownerInput).toHaveValue("buggy");
    await expect(createBugModal.severitySelect).toHaveValue("mid");
    await expect(createBugModal.severityOptions).toHaveText(["HIGH", "MID", "LOW"]);
  });
});
