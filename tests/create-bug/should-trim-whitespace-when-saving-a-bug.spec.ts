// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { deleteBugsByTitle } from '../support/bugs';
import { startFromSeed } from '../support/seed-session';

const title = 'Wiper motor groans';

test.describe('Saving a new bug', () => {
  test('should-trim-whitespace-when-saving-a-bug', async ({
    loginPage,
    boardPage,
    createBugModal,
    editBugModal,
    request,
  }) => {
    try {
      await startFromSeed(loginPage, boardPage);

      // 1. Click the "New Bug" button in the title bar
      await boardPage.openNewBug();

      // 2. Type "  Wiper motor groans  " into the Title field
      await createBugModal.fillTitle('  Wiper motor groans  ');

      // 3. Select "LOW" in the Severity dropdown
      await createBugModal.selectSeverity('LOW');

      // 4. Replace the Owner field with "  vanny  "
      await createBugModal.fillOwner('  vanny  ');

      // 5. Type "  The wipers drag across a dry windshield.  " into the Description field
      await createBugModal.fillDescription('  The wipers drag across a dry windshield.  ');

      // 6. Click the "Save" button
      await createBugModal.save();

      const row = boardPage.bugEntries.filter({ hasText: title });

      await expect(createBugModal.dialog).toBeHidden();
      await expect(row.getByRole('cell').nth(2)).toHaveText(title);
      await expect(row.getByRole('cell').nth(3)).toHaveText('vanny');

      // 7. Click that bug's row
      await boardPage.openBug(title);

      await expect(editBugModal.descriptionInput).toHaveValue(
        'The wipers drag across a dry windshield.',
      );
    } finally {
      await deleteBugsByTitle(request, title);
    }
  });
});
