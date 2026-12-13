import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const CV_PDFS = ['/Brandon-Dam-CV-FR.pdf', '/Brandon-Dam-CV-EN.pdf'];

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: false,
			strict: true
		}),
		prerender: {
			entries: ['*'],
			// Strict by default: a broken internal link fails the build.
			// Single documented exception — the CV PDFs are rendered by `cv-builder`
			// and copied into `static/` before deploying (see README). Everything
			// else still throws.
			handleHttpError: ({ path, message }) => {
				if (CV_PDFS.includes(path)) {
					console.warn(
						`\n[prerender] ${path} not in static/ yet — drop the CV here before deploying.\n`
					);
					return;
				}
				throw new Error(message);
			}
		}
	}
};

export default config;
