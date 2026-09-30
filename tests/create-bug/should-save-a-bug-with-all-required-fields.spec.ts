// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { deleteBugsByTitle } from '../support/bugs';
import { startFromSeed } from '../support/seed-session';

const title = 'Login fails with special characters';

test.describe('Saving a new bug', () => {
  test('should-save-a-bug-with-all-required-fields', async ({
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

      // 2. Type "Login fails with special characters" into the Title field
      await createBugModal.fillTitle(title);

      // 3. Select "HIGH" in the Severity dropdown
      await createBugModal.selectSeverity('HIGH');

      // 4. Leave the Owner field as "buggy"

      // 5. Type "When I use < and > in my password, login fails." into the Description field
      await createBugModal.fillDescription('When I use < and > in my password, login fails.');

      // 6. Click the "Save" button
      await createBugModal.save();

      const row = boardPage.bugEntries.filter({ hasText: title });

      await expect(createBugModal.dialog).toBeHidden();
      await expect(row).toBeVisible();
      await expect(row.getByRole('cell').nth(1)).toHaveText('HIGH');
      await expect(row.getByRole('cell').nth(3)).toHaveText('buggy');
      await expect(row.getByRole('cell').nth(0)).toHaveText(/^\d+$/);

      // 7. Click that bug's row
      await boardPage.openBug(title);

      await expect(editBugModal.descriptionInput).toHaveValue(
        'When I use < and > in my password, login fails.',
      );
      await expect(editBugModal.selectedState).toHaveText('Open');
    } finally {
      await deleteBugsByTitle(request, title);
    }
  });
});
