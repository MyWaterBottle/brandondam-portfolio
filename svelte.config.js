import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const CV_PDF = '/Thirdbridge-Developpeur-Fullstack-Brandon-Dam.pdf';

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
			// Single documented exception — the CV PDF is rendered by `cv-builder`
			// and copied into `static/` before deploying (see README). Everything
			// else still throws.
			handleHttpError: ({ path, message }) => {
				if (path === CV_PDF) {
					console.warn(`\n[prerender] ${CV_PDF} not in static/ yet — drop the CV here before deploying.\n`);
					return;
				}
				throw new Error(message);
			}
		}
	}
};

export default config;
