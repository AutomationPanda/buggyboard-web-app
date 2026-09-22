// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "../fixtures";

test.describe("Closing without saving", () => {
  test("reopening-modal-clears-entered-data", async ({
    loginPage,
    boardPage,
    createBugModal,
  }) => {
    // Seed signs in as buggy and opens the board.
    await loginPage.goto();
    await loginPage.login("buggy", "1970beetle");

    // 1. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    // 2. Type "Login fails with <plan-reopen>" into the Title field
    await createBugModal.titleInput.fill("Login fails with <plan-reopen>");

    // 3. Select "HIGH" in the Severity dropdown
    await createBugModal.selectSeverity("HIGH");

    // 4. Replace the Owner field with "vanny"
    await createBugModal.ownerInput.fill("vanny");

    // 5. Type "This draft should be discarded." into the Description field
    await createBugModal.descriptionInput.fill("This draft should be discarded.");

    // 6. Click the Cancel button
    await createBugModal.cancelButton.click();

    await expect(createBugModal.dialog).toBeHidden();

    // 7. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    await expect(createBugModal.titleInput).toHaveValue("");
    await expect(createBugModal.titleInput).toBeFocused();
    await expect(createBugModal.descriptionInput).toHaveValue("");
    await expect(createBugModal.ownerInput).toHaveValue("buggy");
    await expect(createBugModal.severitySelect).toHaveValue("mid");
  });
});
