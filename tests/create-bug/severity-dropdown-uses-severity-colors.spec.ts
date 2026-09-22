// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "../fixtures";

const severityColors = {
  mid: "rgb(166, 124, 71)",
  high: "rgb(184, 74, 46)",
  low: "rgb(74, 107, 94)",
} as const;

test.describe("Opening the create-bug modal", () => {
  test("severity-dropdown-uses-severity-colors", async ({
    loginPage,
    boardPage,
    createBugModal,
  }) => {
    // Seed signs in as buggy and opens the board.
    await loginPage.goto();
    await loginPage.login("buggy", "1970beetle");

    // 1. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    await expect(createBugModal.severitySelect).toHaveValue("mid");
    await expect(createBugModal.severitySelect).toHaveCSS("color", severityColors.mid);
    await expect(createBugModal.severitySelect).not.toHaveCSS(
      "background-color",
      "rgba(0, 0, 0, 0)",
    );

    // 2. Select "HIGH" in the Severity dropdown
    await createBugModal.selectSeverity("HIGH");

    await expect(createBugModal.severitySelect).toHaveValue("high");
    await expect(createBugModal.severitySelect).toHaveCSS("color", severityColors.high);
    await expect(createBugModal.severitySelect).not.toHaveCSS(
      "background-color",
      "rgba(0, 0, 0, 0)",
    );

    // 3. Select "LOW" in the Severity dropdown
    await createBugModal.selectSeverity("LOW");

    await expect(createBugModal.severitySelect).toHaveValue("low");
    await expect(createBugModal.severitySelect).toHaveCSS("color", severityColors.low);
    await expect(createBugModal.severitySelect).not.toHaveCSS(
      "background-color",
      "rgba(0, 0, 0, 0)",
    );
  });
});
