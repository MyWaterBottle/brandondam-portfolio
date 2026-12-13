import type { Lang } from './content';

/**
 * Single source of truth for the active language.
 * Svelte 5 rune module: mutating `ui.lang` re-renders every derived copy
 * on the page. No i18n package, no async loading, no layout shift.
 */
export const ui = $state<{ lang: Lang }>({ lang: 'fr' });

export function setLang(lang: Lang): void {
	ui.lang = lang;
}

export function toggleLang(): void {
	ui.lang = ui.lang === 'fr' ? 'en' : 'fr';
}
