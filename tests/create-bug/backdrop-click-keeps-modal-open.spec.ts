// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "../fixtures";

const title = "Login fails with <plan-backdrop>";

test.describe("Closing without saving", () => {
  test("backdrop-click-keeps-modal-open", async ({
    loginPage,
    boardPage,
    createBugModal,
  }) => {
    // Seed signs in as buggy and opens the board.
    await loginPage.goto();
    await loginPage.login("buggy", "1970beetle");

    // 1. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    // 2. Type "Login fails with <plan-backdrop>" into the Title field
    await createBugModal.titleInput.fill(title);

    // 3. Select "LOW" in the Severity dropdown
    await createBugModal.selectSeverity("LOW");

    // 4. Replace the Owner field with "vanny"
    await createBugModal.ownerInput.fill("vanny");

    // 5. Type "Keep this draft." into the Description field
    await createBugModal.descriptionInput.fill("Keep this draft.");

    // 6. Click the dimmed area outside the modal
    await createBugModal.clickBackdrop();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.titleInput).toHaveValue(title);
    await expect(createBugModal.severitySelect).toHaveValue("low");
    await expect(createBugModal.ownerInput).toHaveValue("vanny");
    await expect(createBugModal.descriptionInput).toHaveValue("Keep this draft.");
  });
});
