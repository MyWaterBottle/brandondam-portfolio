<script lang="ts">
	import { onMount } from 'svelte';
	import { colophon } from '$lib/content';
	import { cv, ui } from '$lib/state/ui.svelte';

	let clock = $state('');

	const fmt = new Intl.DateTimeFormat('en-US', {
		timeZone: 'America/Toronto',
		hour: 'numeric',
		minute: '2-digit',
		hour12: true,
		timeZoneName: 'short'
	});

	function tick(): void {
		clock = fmt.format(new Date());
	}

	onMount(() => {
		tick();
		const id = setInterval(tick, 30_000);
		return () => clearInterval(id);
	});
</script>

<footer class="colophon">
	<div class="wrap">
		<p class="col-links">
			<a href="mailto:{colophon.email}">{colophon.email}</a>
			<span class="sep" aria-hidden="true">·</span>
			<a href={cv()}>{colophon.cv[ui.lang]}</a>
			<span class="sep" aria-hidden="true">·</span>
			<a href={colophon.github.href} target="_blank" rel="noreferrer noopener">{colophon.github.text}</a>
		</p>
		<p class="clock">
			{clock ? `${colophon.city} · ${clock}` : colophon.city}
		</p>
	</div>
</footer>
