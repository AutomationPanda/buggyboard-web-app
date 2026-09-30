import { expect } from '@playwright/test';
import type { BoardPage } from '../pages/board-page';
import type { LoginPage } from '../pages/login-page';
import users from '../../users.json' with { type: 'json' };

const seedUser = users[0];

export async function startFromSeed(loginPage: LoginPage, boardPage: BoardPage) {
  await loginPage.goto();
  await loginPage.login(seedUser.username, seedUser.password);
  await expect(boardPage.bugTable).toBeVisible();
}
