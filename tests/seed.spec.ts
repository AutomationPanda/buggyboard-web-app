import { test, expect } from "./fixtures";

/**
 * Seed for Playwright planner, generator, healer, and playwright-cli.
 * Signs in as the default user from users.json and stops on the board.
 * Agents run this file first, then continue from the signed-in page.
 */
test("seed", async ({ loginPage, boardPage }) => {
  await loginPage.goto();
  await loginPage.login("buggy", "1970beetle");

  await expect(boardPage.logoutButton).toBeVisible();
});
