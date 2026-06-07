export interface GitHubUserData {
  username: string;
  name: string | null;
  bio: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  avatarUrl: string;
  htmlUrl: string;
  createdAt: string;
}

export interface GitHubRepoData {
  name: string;
  description: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
  topics: string[];
  hasWiki: boolean;
}

export interface GitHubProfileData {
  user: GitHubUserData;
  repos: GitHubRepoData[];
  languages: Record<string, number>;
}

function parseGitHubUsername(url: string): string {
  const trimmed = url.trim().replace(/\/$/, "");
  const match = trimmed.match(/github\.com\/([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?)/);
  if (match) return match[1];
  if (/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(trimmed)) return trimmed;
  throw new Error("Invalid GitHub profile URL or username");
}

async function githubFetch(path: string): Promise<Response> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "CareerLens-AI",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(`https://api.github.com${path}`, { headers, next: { revalidate: 300 } });
  if (!res.ok) {
    if (res.status === 404) throw new Error("GitHub user not found");
    if (res.status === 403) throw new Error("GitHub API rate limit exceeded. Try again later or add GITHUB_TOKEN.");
    throw new Error(`GitHub API error: ${res.status}`);
  }
  return res;
}

export async function fetchGitHubProfile(input: string): Promise<GitHubProfileData> {
  const username = parseGitHubUsername(input);

  const [userRes, reposRes] = await Promise.all([
    githubFetch(`/users/${username}`),
    githubFetch(`/users/${username}/repos?sort=updated&per_page=30`),
  ]);

  const userJson = await userRes.json();
  const reposJson = await reposRes.json();

  const repos: GitHubRepoData[] = reposJson.map(
    (r: {
      name: string;
      description: string | null;
      language: string | null;
      stargazers_count: number;
      forks_count: number;
      updated_at: string;
      topics?: string[];
      has_wiki: boolean;
    }) => ({
      name: r.name,
      description: r.description,
      language: r.language,
      stargazersCount: r.stargazers_count,
      forksCount: r.forks_count,
      updatedAt: r.updated_at,
      topics: r.topics ?? [],
      hasWiki: r.has_wiki,
    })
  );

  const languages: Record<string, number> = {};
  for (const repo of repos.slice(0, 10)) {
    if (!repo.language) continue;
    try {
      const langRes = await githubFetch(`/repos/${username}/${repo.name}/languages`);
      const langData = await langRes.json();
      for (const [lang, bytes] of Object.entries(langData)) {
        languages[lang] = (languages[lang] ?? 0) + (bytes as number);
      }
    } catch {
      // skip language fetch failures for individual repos
    }
  }

  return {
    user: {
      username: userJson.login,
      name: userJson.name,
      bio: userJson.bio,
      publicRepos: userJson.public_repos,
      followers: userJson.followers,
      following: userJson.following,
      avatarUrl: userJson.avatar_url,
      htmlUrl: userJson.html_url,
      createdAt: userJson.created_at,
    },
    repos,
    languages,
  };
}
