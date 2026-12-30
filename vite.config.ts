import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const scrapIndexRewrite = {
	name: 'scrap-index-rewrite',
	configureServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: unknown, next: () => void) => void) => void } }) {
		server.middlewares.use((req, _res, next) => {
			if (req.url && /^\/[a-z0-9][a-z0-9-]*\/$/.test(req.url)) {
				req.url += 'index.html';
			}
			next();
		});
	}
};

export default defineConfig({
	plugins: [
		scrapIndexRewrite,
		sveltekit({
			files: {
				assets: 'scraps'
			},
			prerender: {
				crawl: false,
				entries: ['/']
			},
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter()
		})
	]
});
