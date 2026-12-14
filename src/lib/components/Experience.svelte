<script lang="ts">
	import { experience } from '$lib/content';
	import { t } from '$lib/state/ui.svelte';
</script>

<section id="experience" class="band" aria-labelledby="exp-title">
	<div class="wrap">
		<div class="section-head">
			<p class="kicker">{t(experience.kicker)}</p>
			<h2 class="h2" id="exp-title">{t(experience.title)}</h2>
		</div>

		<div class="exp tile">
			{#each experience.entries as entry, i (entry.org)}
				<article class="exp-entry" class:exp-entry--first={i === 0}>
					<header class="exp-head">
						<h3 class="exp-org">{entry.org}</h3>
						<p class="exp-meta">
							{t(entry.role)} · <span class="exp-dates">{t(entry.dates)}</span>
						</p>
					</header>
					<p class="exp-summary">{t(entry.summary)}</p>
				</article>
			{/each}
		</div>
	</div>
</section>
