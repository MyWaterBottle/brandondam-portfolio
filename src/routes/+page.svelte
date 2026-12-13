<script lang="ts">
	import { onMount } from 'svelte';
	import { meta, footer } from '$lib/content';
	import { ui } from '$lib/state/ui.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Pipeline from '$lib/components/Pipeline.svelte';
	import CaseStudy from '$lib/components/CaseStudy.svelte';
	import Bento from '$lib/components/Bento.svelte';
	import Topology from '$lib/components/Topology.svelte';
	import StackWall from '$lib/components/StackWall.svelte';
	import Contact from '$lib/components/Contact.svelte';

	const m = $derived(meta[ui.lang]);

	$effect(() => {
		document.documentElement.dataset.theme = ui.theme;
		document.documentElement.lang = ui.lang === 'fr' ? 'fr-CA' : 'en-CA';
		const metaTheme = document.getElementById('meta-theme');
		if (metaTheme) metaTheme.setAttribute('content', ui.theme === 'light' ? '#fbfaf7' : '#06070a');
	});

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (!matchMedia('(pointer: fine)').matches) return;

		const onMove = (event: PointerEvent): void => {
			const target = event.target as HTMLElement | null;
			const tile = target?.closest?.('.tile');
			if (!(tile instanceof HTMLElement)) return;
			const box = tile.getBoundingClientRect();
			tile.style.setProperty('--mx', `${event.clientX - box.left}px`);
			tile.style.setProperty('--my', `${event.clientY - box.top}px`);
		};

		window.addEventListener('pointermove', onMove, { passive: true });
		return () => window.removeEventListener('pointermove', onMove);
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
	<Pipeline />
	<CaseStudy />
	<Bento />
	<Topology />
	<StackWall />
	<Contact />
</main>

<footer class="footer">
	<div class="wrap">
		<p>{footer}</p>
	</div>
</footer>
