<script lang="ts">
	import { colophon } from '$lib/content';
	import { cv, ui } from '$lib/state/ui.svelte';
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
	</div>
</footer>
