import { cache } from "react";
import { profile } from "@/data/profile";

const user = new URL(profile.github).pathname;
let lastKnownCount = 26;

async function read(path: string) {
  try {
    const response = await fetch("https://api.github.com/users" + user + path, {
      next: { revalidate: 3600 }, signal: AbortSignal.timeout(3500),
    });
    if (response.ok) return await response.json();
  } catch {
    // Keep the local portfolio available during provider outages.
  }
  return null;
}

export const publicActivity = cache(async () => {
  const [account, recent] = await Promise.all([read(""), read("/repos?type=owner&sort=pushed&per_page=3")]);
  const fresh = Number.isInteger(account?.public_repos) && account.public_repos >= 0;
  if (fresh) lastKnownCount = account.public_repos;
  const repositories: { name: string; pushed: string }[] = [];
  if (Array.isArray(recent)) {
    for (const repo of recent) {
      if (typeof repo?.name === "string" && typeof repo.pushed_at === "string") {
        repositories.push({ name: repo.name, pushed: repo.pushed_at.slice(0, 10) });
      }
    }
  }
  return { total: lastKnownCount, fresh, repositories };
});
