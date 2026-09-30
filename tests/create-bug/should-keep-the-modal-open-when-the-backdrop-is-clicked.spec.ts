// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { startFromSeed } from '../support/seed-session';

test.describe('Dismissing the create-bug modal', () => {
  test('should-keep-the-modal-open-when-the-backdrop-is-clicked', async ({
    loginPage,
    boardPage,
    createBugModal,
  }) => {
    await startFromSeed(loginPage, boardPage);

    // 1. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();

    // 2. Type "Brake pedal sticks" into the Title field
    await createBugModal.fillTitle('Brake pedal sticks');

    // 3. Select "LOW" in the Severity dropdown
    await createBugModal.selectSeverity('LOW');

    // 4. Click the dimmed area outside the modal
    await createBugModal.clickBackdrop();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.titleInput).toHaveValue('Brake pedal sticks');
    await expect(createBugModal.selectedSeverity).toHaveText('LOW');
  });
});
