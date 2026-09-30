// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { startFromSeed } from '../support/seed-session';

test.describe('Opening the create-bug modal', () => {
  test('should-default-owner-to-the-current-user', async ({ loginPage, boardPage, createBugModal }) => {
    await startFromSeed(loginPage, boardPage);

    // 1. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.ownerInput).toHaveValue('buggy');
  });
});
