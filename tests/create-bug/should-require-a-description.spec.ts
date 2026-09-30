// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { startFromSeed } from '../support/seed-session';

test.describe('Required fields', () => {
  test('should-require-a-description', async ({ loginPage, boardPage, createBugModal }) => {
    await startFromSeed(loginPage, boardPage);

    // 1. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();

    // 2. Type "Radio loses the station" into the Title field
    await createBugModal.fillTitle('Radio loses the station');

    // 3. Leave the Owner field as "buggy"

    // 4. Leave the Description field blank

    // 5. Click the "Save" button
    await createBugModal.save();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.alert).toContainText('Description is required.');
    await expect(createBugModal.alert).not.toContainText('Title is required.');
    await expect(createBugModal.alert).not.toContainText('Owner is required.');
  });
});
