// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { startFromSeed } from '../support/seed-session';

const title = 'Should not save via X';

test.describe('Dismissing the create-bug modal', () => {
  test('should-close-with-the-x-button-without-saving', async ({
    loginPage,
    boardPage,
    createBugModal,
  }) => {
    await startFromSeed(loginPage, boardPage);

    // 1. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();

    // 2. Type "Should not save via X" into the Title field
    await createBugModal.fillTitle(title);

    // 3. Type "This bug must not be stored." into the Description field
    await createBugModal.fillDescription('This bug must not be stored.');

    // 4. Click the "Close" button in the upper right corner of the modal
    await createBugModal.close();

    await expect(createBugModal.dialog).toBeHidden();
    await expect(boardPage.bugEntries.filter({ hasText: title })).toHaveCount(0);
  });
});
