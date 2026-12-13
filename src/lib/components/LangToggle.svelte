<script lang="ts">
	import { nav } from '$lib/content';
	import { ui, setLang } from '$lib/state/ui.svelte';

	const isFr = $derived(ui.lang === 'fr');
</script>

<div class="seg" role="group" aria-label={nav.langLabel}>
	<button type="button" aria-pressed={isFr} onclick={() => setLang('fr')}>FR</button>
	<button type="button" aria-pressed={!isFr} onclick={() => setLang('en')}>EN</button>
</div>
