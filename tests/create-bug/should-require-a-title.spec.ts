// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { startFromSeed } from '../support/seed-session';

test.describe('Required fields', () => {
  test('should-require-a-title', async ({ loginPage, boardPage, createBugModal }) => {
    await startFromSeed(loginPage, boardPage);

    // 1. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();

    // 2. Leave the Title field blank

    // 3. Leave the Owner field as "buggy"

    // 4. Type "The horn only works when the wheel is turned left." into the Description field
    await createBugModal.fillDescription('The horn only works when the wheel is turned left.');

    // 5. Click the "Save" button
    await createBugModal.save();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.alert).toContainText('Title is required.');
    await expect(createBugModal.alert).not.toContainText('Owner is required.');
    await expect(createBugModal.alert).not.toContainText('Description is required.');
  });
});
