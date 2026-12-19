import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://peacefulmountainsystem.com",
	output: "static",
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		// sitemap-index.xml を自動生成（404 ページは除外）
		sitemap({ filter: (page) => !page.includes("/404") }),
	],
	devToolbar: { enabled: false },
	vite: {
		server: {
			hmr: {
				protocol: 'ws',
				host: 'localhost',
				clientPort: 4321,
			},
		},
	},
});
