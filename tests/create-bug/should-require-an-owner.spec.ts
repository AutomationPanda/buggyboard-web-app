// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { startFromSeed } from '../support/seed-session';

test.describe('Required fields', () => {
  test('should-require-an-owner', async ({ loginPage, boardPage, createBugModal }) => {
    await startFromSeed(loginPage, boardPage);

    // 1. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();

    // 2. Type "Trunk latch pops open" into the Title field
    await createBugModal.fillTitle('Trunk latch pops open');

    // 3. Clear the Owner field
    await createBugModal.fillOwner('');

    // 4. Type "The trunk opens after a sharp bump." into the Description field
    await createBugModal.fillDescription('The trunk opens after a sharp bump.');

    // 5. Click the "Save" button
    await createBugModal.save();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.alert).toContainText('Owner is required.');
    await expect(createBugModal.alert).not.toContainText('Title is required.');
    await expect(createBugModal.alert).not.toContainText('Description is required.');
  });
});
