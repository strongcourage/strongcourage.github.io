// Star counts for GitHub repos linked from Notion content, fetched at build time.
// A bold link to a repo root (e.g. **[UAFuzz](https://github.com/strongcourage/uafuzz)**)
// gets a "★ 353" badge; see components/notion-blocks/annotations/Anchor.astro.

const cache = new Map<string, Promise<number | null>>();

/** "owner/repo" for a link to a repo root (trailing slash / .git allowed), else null. */
export function githubRepoFromUrl(href: string | undefined): string | null {
	if (!href) return null;
	let url: URL;
	try {
		url = new URL(href);
	} catch {
		return null;
	}
	if (url.hostname !== "github.com" && url.hostname !== "www.github.com") return null;
	const parts = url.pathname.replace(/\.git$/, "").split("/").filter(Boolean);
	if (parts.length !== 2) return null;
	return `${parts[0]}/${parts[1]}`;
}

async function fetchStars(repo: string): Promise<number | null> {
	const headers: Record<string, string> = {
		Accept: "application/vnd.github+json",
		"User-Agent": "webtrotion-site-build",
	};
	const token = process.env.GITHUB_TOKEN;
	if (token) headers.Authorization = `Bearer ${token}`;
	try {
		const res = await fetch(`https://api.github.com/repos/${repo}`, {
			headers,
			signal: AbortSignal.timeout(10_000),
		});
		if (!res.ok) {
			console.warn(`[github-stars] ${repo}: HTTP ${res.status}, badge skipped`);
			return null;
		}
		const data = (await res.json()) as { stargazers_count?: number };
		return typeof data.stargazers_count === "number" ? data.stargazers_count : null;
	} catch (err) {
		console.warn(`[github-stars] ${repo}: ${(err as Error).message}, badge skipped`);
		return null;
	}
}

/** Star count for "owner/repo", or null if it can't be fetched (the badge is then omitted). */
export function getGithubStars(repo: string): Promise<number | null> {
	const key = repo.toLowerCase();
	let p = cache.get(key);
	if (!p) {
		p = fetchStars(repo);
		cache.set(key, p);
	}
	return p;
}

export function formatStars(n: number): string {
	return n >= 1000 ? `${(n / 1000).toFixed(n >= 10_000 ? 0 : 1)}k` : String(n);
}
