// Citation counts for papers linked from Notion content, fetched at build time.
// A bold link whose text matches a paper title on the Google Scholar profile
// (e.g. **[Directed Greybox Fuzzing](…)**) gets a "Cited by 1358" badge;
// see components/notion-blocks/annotations/Anchor.astro.
//
// The profile page is fetched once per build. If Scholar can't be reached or
// refuses the request, badges are simply omitted.

const SCHOLAR_USER_ID = process.env.SCHOLAR_USER_ID || "PwFTpwMAAAAJ";

export interface ScholarCitation {
	count: number;
	url: string;
}

let profile: Promise<Map<string, ScholarCitation>> | null = null;

/** Lowercase, drop tags/punctuation and collapse spaces so titles match regardless of casing. */
export function normalizeTitle(title: string): string {
	return title
		.replace(/<[^>]+>/g, " ")
		.toLowerCase()
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[^a-z0-9]+/g, " ")
		.trim();
}

function decodeEntities(s: string): string {
	return s
		.replace(/&amp;/g, "&")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

async function fetchProfile(): Promise<Map<string, ScholarCitation>> {
	const map = new Map<string, ScholarCitation>();
	const base = "https://scholar.google.com";
	const url = `${base}/citations?user=${SCHOLAR_USER_ID}&hl=en&cstart=0&pagesize=100`;
	try {
		const res = await fetch(url, {
			headers: {
				"User-Agent":
					"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
				"Accept-Language": "en",
			},
			signal: AbortSignal.timeout(15_000),
		});
		if (!res.ok) {
			console.warn(`[scholar-citations] HTTP ${res.status}, citation badges skipped`);
			return map;
		}
		const html = await res.text();
		// Each row: <a href="/citations?view_op=…" class="gsc_a_at">Title</a> … <a … class="gsc_a_ac gs_ibl">123</a>
		const rowRe =
			/<a href="([^"]+)" class="gsc_a_at">([\s\S]*?)<\/a>[\s\S]*?class="gsc_a_ac gs_ibl"[^>]*>(\d*)</g;
		for (const m of html.matchAll(rowRe)) {
			const count = Number(m[3]);
			if (!m[3] || !Number.isFinite(count)) continue;
			const title = normalizeTitle(decodeEntities(m[2]));
			if (title) map.set(title, { count, url: base + decodeEntities(m[1]) });
		}
		if (map.size === 0) {
			console.warn("[scholar-citations] no papers parsed (blocked or layout changed), badges skipped");
		}
	} catch (err) {
		console.warn(`[scholar-citations] ${(err as Error).message}, citation badges skipped`);
	}
	return map;
}

/** Citation count and Scholar page for a paper title, or null if it isn't on the profile. */
export async function getCitations(title: string | undefined): Promise<ScholarCitation | null> {
	if (!title) return null;
	const key = normalizeTitle(title);
	if (key.split(" ").length < 3) return null; // short link texts are never paper titles
	profile ??= fetchProfile();
	return (await profile).get(key) ?? null;
}
