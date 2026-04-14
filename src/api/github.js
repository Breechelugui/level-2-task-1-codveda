const BASE = 'https://api.github.com';

export async function searchRepos(query, page = 1) {
  const res = await fetch(
    `${BASE}/search/repositories?q=${encodeURIComponent(query)}&sort=stars&per_page=9&page=${page}`
  );
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return res.json();
}

export async function getUserRepos(username) {
  const res = await fetch(`${BASE}/users/${username}/repos?sort=updated&per_page=9`);
  if (!res.ok) throw new Error(`User not found: ${res.status}`);
  return res.json();
}
