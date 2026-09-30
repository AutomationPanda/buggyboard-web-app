import type { APIRequestContext } from '@playwright/test';

interface BugRecord {
  id: number;
  title: string;
  owner: string;
  description: string;
}

export async function listBugs(request: APIRequestContext): Promise<BugRecord[]> {
  const response = await request.get('/api/bugs');
  if (!response.ok()) {
    throw new Error(`Could not list bugs: ${response.status()}`);
  }
  return (await response.json()) as BugRecord[];
}

export async function deleteBugsByTitle(request: APIRequestContext, title: string) {
  const bugs = await listBugs(request);
  const matches = bugs.filter((bug) => bug.title === title);
  for (const bug of matches) {
    const response = await request.delete(`/api/bugs/${bug.id}`);
    if (!response.ok()) {
      throw new Error(`Could not delete bug ${bug.id}: ${response.status()}`);
    }
  }
}
