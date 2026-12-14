<script lang="ts">
	import { about, meta } from '$lib/content';
	import { ui } from '$lib/state/ui.svelte';
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import WorkIndex from '$lib/components/WorkIndex.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';

	const m = $derived(meta[ui.lang]);

	$effect(() => {
		document.documentElement.dataset.theme = ui.theme;
		document.documentElement.lang = ui.lang === 'fr' ? 'fr-CA' : 'en-CA';
		const metaTheme = document.getElementById('meta-theme');
		if (metaTheme) metaTheme.setAttribute('content', ui.theme === 'light' ? '#f7f4ee' : '#121210');
	});
</script>

<svelte:head>
	<title>{m.title}</title>
	<meta name="description" content={m.description} />
	<meta property="og:title" content={m.title} />
	<meta property="og:description" content={m.description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://brandondam.dev/" />
	<link rel="canonical" href="https://brandondam.dev/" />
</svelte:head>

<SiteHeader />

<main id="top" class="wrap">
	<Hero />
	<WorkIndex />
	<section class="section" id="about">
		<h2 class="section-label">{about.label[ui.lang]}</h2>
		{#each about.paragraphs as paragraph, i (i)}
			<p class="about-p">{paragraph[ui.lang]}</p>
		{/each}
	</section>
</main>

<SiteFooter />
