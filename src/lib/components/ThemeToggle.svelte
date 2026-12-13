<script lang="ts">
	import { ui, toggleTheme } from '$lib/state/ui.svelte';

	const isDark = $derived(ui.theme === 'dark');
	const label = $derived(
		ui.lang === 'fr'
			? isDark
				? 'Passer au thème clair'
				: 'Passer au thème sombre'
			: isDark
				? 'Switch to light theme'
				: 'Switch to dark theme'
	);
</script>

<button class="icon-btn" type="button" onclick={toggleTheme} aria-label={label} aria-pressed={!isDark}>
	{#if isDark}
		<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
			<circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.6" />
			<path
				d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"
				stroke="currentColor"
				stroke-width="1.6"
				stroke-linecap="round"
			/>
		</svg>
	{:else}
		<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
			<path
				d="M20.5 14.4A8.6 8.6 0 1 1 9.6 3.5a6.9 6.9 0 0 0 10.9 10.9Z"
				stroke="currentColor"
				stroke-width="1.6"
				stroke-linejoin="round"
			/>
		</svg>
	{/if}
</button>
