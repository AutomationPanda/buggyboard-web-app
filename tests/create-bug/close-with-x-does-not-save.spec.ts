// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "../fixtures";

const title = "Login fails with <plan-close>";

test.describe("Closing without saving", () => {
  test("close-with-x-does-not-save", async ({ loginPage, boardPage, createBugModal }) => {
    // Seed signs in as buggy and opens the board.
    await loginPage.goto();
    await loginPage.login("buggy", "1970beetle");

    // 1. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    // 2. Type "Login fails with <plan-close>" into the Title field
    await createBugModal.titleInput.fill(title);

    // 3. Type "This draft should be discarded." into the Description field
    await createBugModal.descriptionInput.fill("This draft should be discarded.");

    // 4. Click the × button in the upper right corner of the modal
    await createBugModal.closeButton.click();

    await expect(createBugModal.dialog).toBeHidden();
    await expect(boardPage.bugsTable).not.toContainText(title);
  });
});
