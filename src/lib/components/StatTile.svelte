<script lang="ts">
	import { t } from '$lib/state/ui.svelte';
	import type { Stat } from '$lib/content';

	let { stat }: { stat: Stat } = $props();
</script>

<div class="stat tile">
	<span class="stat-num">{stat.value}</span>
	<span class="stat-label">{t(stat.label)}</span>
</div>
