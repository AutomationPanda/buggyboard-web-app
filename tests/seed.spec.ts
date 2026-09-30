import users from '../users.json' with { type: 'json' };
import { test, expect } from './fixtures';

const firstUser = users[0];

test('seed', async ({ loginPage, boardPage }) => {
  await loginPage.goto();
  await loginPage.login(firstUser.username, firstUser.password);

  await expect(boardPage.bugTable).toBeVisible();
});
