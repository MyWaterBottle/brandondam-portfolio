<script lang="ts">
	import { meta, footer } from '$lib/content';
	import { ui } from '$lib/state/ui.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import CaseStudy from '$lib/components/CaseStudy.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import Homelab from '$lib/components/Homelab.svelte';
	import Pipeline from '$lib/components/Pipeline.svelte';
	import StackWall from '$lib/components/StackWall.svelte';
	import Contact from '$lib/components/Contact.svelte';

	const m = $derived(meta[ui.lang]);

	$effect(() => {
		document.documentElement.dataset.theme = ui.theme;
		document.documentElement.lang = ui.lang === 'fr' ? 'fr-CA' : 'en-CA';
		const metaTheme = document.getElementById('meta-theme');
		if (metaTheme) metaTheme.setAttribute('content', ui.theme === 'light' ? '#fbfaf7' : '#0d0f12');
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

<Nav />

<main id="top">
	<Hero />
	<CaseStudy />
	<Experience />
	<Homelab />
	<Pipeline />
	<StackWall />
	<Contact />
</main>

<footer class="footer">
	<div class="wrap">
		<p>{footer}</p>
	</div>
</footer>
