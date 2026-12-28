import type { AstroIntegration } from "astro";
import type { FileObject } from "@/lib/interfaces";
import { getDataSource, downloadFile, isNotionHostedIconUrl } from "../lib/notion/client";

export default (): AstroIntegration => ({
	name: "custom-icon-downloader",
	hooks: {
		"astro:build:start": async () => {
			const database = await getDataSource();
			const icon = database.Icon as FileObject;
			if (!database.Icon || !icon?.Url) {
				return Promise.resolve();
			}

			const shouldCacheLocally =
				icon.Type === "file" ||
				icon.Type === "custom_emoji" ||
				icon.Type === "icon" ||
				(icon.Type === "external" && isNotionHostedIconUrl(icon.Url));

			if (!shouldCacheLocally) {
				return Promise.resolve();
			}

			let url!: URL;
			try {
				url = new URL(icon.Url);
			} catch (err) {
				console.log("Invalid Icon image URL");
				return Promise.resolve();
			}

			// Download to BOTH locations:
			// 1. src/assets/notion for Astro image optimization (header)
			// 2. public/notion for OG image generation
			//
			// NOTE: isFavicon is intentionally false here. We ship a custom
			// favicon (public/favicon.ico, the Minecraft "MD" tile) that is NOT
			// derived from the Notion icon, so we must not let this step
			// regenerate favicon.ico from the Notion database icon on every build.
			await downloadFile(url, true, false); // to src/assets/notion
			await downloadFile(url, false, false); // to public/notion
		},
	},
});
