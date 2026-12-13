<script lang="ts">
	import { nav, CV_PATH } from '$lib/content';
	import { t } from '$lib/state/ui.svelte';
	import LangToggle from './LangToggle.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
</script>

<header class="nav">
	<div class="wrap nav-inner">
		<a class="wordmark" href="#top">
			<span class="dot" aria-hidden="true"></span>
			brandondam.dev
		</a>

		<nav class="navlinks" aria-label="Sections">
			{#each nav.links as link (link.href)}
				<a href={link.href}>{t(link.label)}</a>
			{/each}
		</nav>

		<div class="nav-right">
			<LangToggle />
			<a class="pill pill--solid pill--sm" href={CV_PATH}>{t(nav.cv)}</a>
			<ThemeToggle />
		</div>
	</div>
</header>
