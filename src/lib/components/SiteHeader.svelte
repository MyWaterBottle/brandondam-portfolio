<script lang="ts">
	import { ui, setLang, toggleTheme } from '$lib/state/ui.svelte';
</script>

<header class="site-head">
	<div class="wrap">
		<p class="home">Brandon Dam</p>
		<div class="head-right">
			<div class="lang" role="group" aria-label="Langue / Language">
				<button type="button" class:is-active={ui.lang === 'fr'} onclick={() => setLang('fr')}>
					FR
				</button>
				<span class="sep" aria-hidden="true">/</span>
				<button type="button" class:is-active={ui.lang === 'en'} onclick={() => setLang('en')}>
					EN
				</button>
			</div>
			<button
				type="button"
				class="theme-btn"
				onclick={toggleTheme}
				aria-label={ui.theme === 'dark'
					? ui.lang === 'fr'
						? 'Passer au thème clair'
						: 'Switch to light theme'
					: ui.lang === 'fr'
						? 'Passer au thème sombre'
						: 'Switch to dark theme'}
			>
				{#if ui.theme === 'dark'}
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="4" />
						<path
							d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
						/>
					</svg>
				{:else}
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
					</svg>
				{/if}
			</button>
		</div>
	</div>
</header>
