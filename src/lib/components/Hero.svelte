<script lang="ts">
	import { hero } from '$lib/content';
	import { ui } from '$lib/state/ui.svelte';
</script>

<section class="hero">
	<h1 class="greeting">{hero.greeting[ui.lang]}</h1>
	<p class="intro">{hero.intro[ui.lang]}</p>
</section>
