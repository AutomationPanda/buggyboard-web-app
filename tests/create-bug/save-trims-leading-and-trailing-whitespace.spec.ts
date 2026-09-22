// spec: specs/testing/create-bug.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from "../fixtures";

const title = `Login fails with <plan-trim> ${crypto.randomUUID()}`;
const typedTitle = `  ${title}  `;
const typedDescription = "  Angle brackets < and > should be stored.  ";
const description = "Angle brackets < and > should be stored.";

test.describe("Saving a bug", () => {
  test("save-trims-leading-and-trailing-whitespace", async ({
    loginPage,
    boardPage,
    createBugModal,
    editBugModal,
  }) => {
    // Seed signs in as buggy and opens the board.
    await loginPage.goto();
    await loginPage.login("buggy", "1970beetle");

    // 1. Click the "New Bug" button in the title bar
    await boardPage.newBugButton.click();

    // 2. Type a unique title that begins with "Login fails with <plan-trim>", with leading and trailing spaces, into the Title field
    await createBugModal.titleInput.fill(typedTitle);

    // 3. Select "LOW" in the Severity dropdown
    await createBugModal.selectSeverity("LOW");

    // 4. Replace the Owner field with "  vanny  "
    await createBugModal.ownerInput.fill("  vanny  ");

    // 5. Type "  Angle brackets < and > should be stored.  " into the Description field
    await createBugModal.descriptionInput.fill(typedDescription);

    // 6. Click the Save button
    await createBugModal.saveButton.click();

    await expect(createBugModal.dialog).toBeHidden();
    await expect(boardPage.bugRow(title)).toBeVisible();
    await expect(boardPage.severityCell(title)).toHaveText("LOW");
    await expect(boardPage.ownerCell(title)).toHaveText("vanny");
    expect(await boardPage.bugRow(title).textContent()).not.toContain(typedTitle);
    expect(await boardPage.ownerCell(title).textContent()).toBe("vanny");

    // 7. Click that row
    await boardPage.bugRow(title).click();

    await expect(editBugModal.titleInput).toHaveValue(title);
    await expect(editBugModal.ownerInput).toHaveValue("vanny");
    await expect(editBugModal.descriptionInput).toHaveValue(description);
  });
});
