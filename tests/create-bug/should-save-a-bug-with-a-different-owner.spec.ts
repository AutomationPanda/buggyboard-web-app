// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { deleteBugsByTitle } from '../support/bugs';
import { startFromSeed } from '../support/seed-session';

const title = 'Headlight flickers on the highway';

test.describe('Saving a new bug', () => {
  test('should-save-a-bug-with-a-different-owner', async ({
    loginPage,
    boardPage,
    createBugModal,
    request,
  }) => {
    try {
      await startFromSeed(loginPage, boardPage);

      // 1. Click the "New Bug" button in the title bar
      await boardPage.openNewBug();

      // 2. Type "Headlight flickers on the highway" into the Title field
      await createBugModal.fillTitle(title);

      // 3. Leave the Severity dropdown on MID

      // 4. Replace the Owner field with "vanny"
      await createBugModal.fillOwner('vanny');

      // 5. Type "The driver-side headlight cuts out above 40 miles per hour." into the Description field
      await createBugModal.fillDescription(
        'The driver-side headlight cuts out above 40 miles per hour.',
      );

      // 6. Click the "Save" button
      await createBugModal.save();

      const row = boardPage.bugEntries.filter({ hasText: title });

      await expect(createBugModal.dialog).toBeHidden();
      await expect(row).toBeVisible();
      await expect(row.getByRole('cell').nth(1)).toHaveText('MID');
      await expect(row.getByRole('cell').nth(3)).toHaveText('vanny');
    } finally {
      await deleteBugsByTitle(request, title);
    }
  });
});
