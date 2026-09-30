// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';
import { severityTextColor } from '../pages/create-bug-modal';
import { startFromSeed } from '../support/seed-session';

test.describe('Opening the create-bug modal', () => {
  test('should-color-code-the-selected-severity', async ({ loginPage, boardPage, createBugModal }) => {
    await startFromSeed(loginPage, boardPage);

    // 1. Click the "New Bug" button in the title bar
    await boardPage.openNewBug();

    await expect(createBugModal.severitySelect).toHaveCSS('color', severityTextColor.MID);

    // 2. Select "HIGH" in the Severity dropdown
    await createBugModal.selectSeverity('HIGH');

    await expect(createBugModal.severitySelect).toHaveCSS('color', severityTextColor.HIGH);

    // 3. Select "LOW" in the Severity dropdown
    await createBugModal.selectSeverity('LOW');

    await expect(createBugModal.severitySelect).toHaveCSS('color', severityTextColor.LOW);
  });
});
