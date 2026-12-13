import { CV_PATHS, type Lang, type T } from '$lib/content';

export type Theme = 'dark' | 'light';

/** Read what the pre-paint FOUC guard already put on <html>. */
function initialTheme(): Theme {
	if (typeof document === 'undefined') return 'light';
	return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

/**
 * Single source of truth for the two UI switches.
 * Svelte 5 rune module: mutating a field re-renders every derived copy on the
 * page — no i18n package, no async loading, no layout shift.
 */
export const ui = $state<{ lang: Lang; theme: Theme }>({ lang: 'fr', theme: initialTheme() });

/** Resolve a bilingual pair against the active language. */
export function t(pair: T): string {
	return pair[ui.lang];
}

/** CV download path matching the active language. */
export function cv(): string {
	return CV_PATHS[ui.lang];
}

export function setLang(lang: Lang): void {
	ui.lang = lang;
}

export function toggleLang(): void {
	ui.lang = ui.lang === 'fr' ? 'en' : 'fr';
}

export function toggleTheme(): void {
	const next: Theme = ui.theme === 'dark' ? 'light' : 'dark';
	ui.theme = next;
	try {
		localStorage.setItem('bd-theme', next);
	} catch {
		/* private mode — the FOUC guard falls back to light */
	}
}
