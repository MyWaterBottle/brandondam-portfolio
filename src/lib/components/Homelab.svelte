<script lang="ts">
	import { infra } from '$lib/content';
	import { t } from '$lib/state/ui.svelte';
</script>

<section id="infra" class="band" aria-labelledby="infra-title">
	<div class="wrap">
		<div class="section-head">
			<p class="kicker">{t(infra.kicker)}</p>
			<h2 class="h2" id="infra-title">{t(infra.title)}</h2>
			<p class="deck">{t(infra.deck)}</p>
		</div>

		<div class="homelab tile">
			{#each infra.services as row (row.label.fr)}
				<div class="svc-row">
					<span class="svc-label">{t(row.label)}</span>
					<div class="stackitems">
						{#each row.items as item (item.fr)}
							<span class="chip">{t(item)}</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>

		<div class="metrics">
			{#each infra.metrics as metric (metric.label.fr)}
				<span class="metric"><b>{metric.value}</b> {t(metric.label)}</span>
			{/each}
		</div>

		<p class="footnote">{t(infra.note)}</p>
	</div>
</section>
