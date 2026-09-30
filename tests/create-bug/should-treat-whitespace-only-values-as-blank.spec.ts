// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { listBugs } from '../support/bugs';
import { startFromSeed } from '../support/seed-session';

test.describe('Required fields', () => {
  test('should-treat-whitespace-only-values-as-blank', async ({
    loginPage,
    boardPage,
    createBugModal,
    request,
  }) => {
    await startFromSeed(loginPage, boardPage);

    // 1. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();

    // 2. Type "   " into the Title field
    await createBugModal.fillTitle('   ');

    // 3. Type "   " into the Owner field
    await createBugModal.fillOwner('   ');

    // 4. Type "   " into the Description field
    await createBugModal.fillDescription('   ');

    // 5. Click the "Save" button
    await createBugModal.save();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.alert.getByRole('listitem')).toHaveText([
      'Title is required.',
      'Owner is required.',
      'Description is required.',
    ]);

    const bugs = await listBugs(request);
    expect(
      bugs.filter(
        (bug) => bug.title.trim() === '' || bug.owner.trim() === '' || bug.description.trim() === '',
      ),
    ).toHaveLength(0);
  });
});
