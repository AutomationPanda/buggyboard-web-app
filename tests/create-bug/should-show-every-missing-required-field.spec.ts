// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { listBugs } from '../support/bugs';
import { startFromSeed } from '../support/seed-session';

test.describe('Required fields', () => {
  test('should-show-every-missing-required-field', async ({
    loginPage,
    boardPage,
    createBugModal,
    request,
  }) => {
    await startFromSeed(loginPage, boardPage);

    // 1. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();
    await expect(createBugModal.ownerInput).toHaveValue('buggy');

    // 2. Clear the Owner field
    await createBugModal.fillOwner('');

    // 3. Leave the Title field and the Description field blank

    // 4. Click the "Save" button
    await createBugModal.save();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.alert.getByRole('listitem')).toHaveText([
      'Title is required.',
      'Owner is required.',
      'Description is required.',
    ]);

    const bugs = await listBugs(request);
    expect(bugs.filter((bug) => bug.title.trim() === '')).toHaveLength(0);
  });
});
