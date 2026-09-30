// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { startFromSeed } from '../support/seed-session';

test.describe('Opening the create-bug modal', () => {
  test('should-reset-the-modal-each-time-it-opens', async ({ loginPage, boardPage, createBugModal }) => {
    await startFromSeed(loginPage, boardPage);

    // 1. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();

    // 2. Type "Brake pedal sticks" into the Title field
    await createBugModal.fillTitle('Brake pedal sticks');

    // 3. Select "LOW" in the Severity dropdown
    await createBugModal.selectSeverity('LOW');

    // 4. Replace the Owner field with "vanny"
    await createBugModal.fillOwner('vanny');

    // 5. Type "The pedal stays down after a stop." into the Description field
    await createBugModal.fillDescription('The pedal stays down after a stop.');

    // 6. Click the "Cancel" button
    await createBugModal.cancel();

    await expect(createBugModal.dialog).toBeHidden();

    // 7. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();

    await expect(createBugModal.titleInput).toHaveValue('');
    await expect(createBugModal.descriptionInput).toHaveValue('');
    await expect(createBugModal.selectedSeverity).toHaveText('MID');
    await expect(createBugModal.ownerInput).toHaveValue('buggy');
    await expect(createBugModal.alert).toHaveCount(0);
  });
});
