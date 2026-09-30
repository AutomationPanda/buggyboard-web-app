// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { startFromSeed } from '../support/seed-session';

test.describe('Opening the create-bug modal', () => {
  test('should-open-the-create-bug-modal', async ({ loginPage, boardPage, createBugModal }) => {
    await startFromSeed(loginPage, boardPage);

    // 1. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(boardPage.page).toHaveURL(/\/board$/);
    await expect(createBugModal.titleInput).toBeFocused();
    await expect(createBugModal.severitySelect).toBeVisible();
    await expect(createBugModal.ownerInput).toBeVisible();
    await expect(createBugModal.descriptionInput).toBeVisible();
    await expect(createBugModal.saveButton).toBeVisible();
    await expect(createBugModal.cancelButton).toBeVisible();
    await expect(createBugModal.closeButton).toBeVisible();
    await expect(createBugModal.idInput).toHaveCount(0);
  });
});
