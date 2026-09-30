// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { startFromSeed } from '../support/seed-session';

test.describe('Opening the create-bug modal', () => {
  test('should-default-severity-to-mid', async ({ loginPage, boardPage, createBugModal }) => {
    await startFromSeed(loginPage, boardPage);

    // 1. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();

    await expect(createBugModal.severitySelect).toBeVisible();
    await expect(createBugModal.selectedSeverity).toHaveText('MID');
    await expect(createBugModal.severityOptions).toHaveText(['HIGH', 'MID', 'LOW']);
  });
});
