<script lang="ts">
	import { stack, SITE_REPO } from '$lib/content';
	import { t } from '$lib/state/ui.svelte';
</script>

<section class="band band--elev" aria-labelledby="stack-title">
	<div class="wrap">
		<div class="section-head">
			<p class="kicker"><b>{stack.num}</b> / {t(stack.kicker)}</p>
			<h2 class="h2" id="stack-title">{t(stack.title)}</h2>
			<p class="deck">{t(stack.line)}</p>
		</div>

		<div class="stack">
			{#each stack.groups as group (group.label.fr)}
				<div class="stackrow">
					<span class="stacklabel">{t(group.label)}</span>
					<div class="stackitems">
						{#each group.items as item (item)}
							<span class="chip">{item}</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>

		<a class="verified" href={SITE_REPO} target="_blank" rel="noreferrer noopener">
			<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
				<path
					d="m5 12.5 4.5 4.5L19 7"
					stroke="currentColor"
					stroke-width="2.2"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
			<span>{t(stack.site)} : <b>{stack.siteStack}</b></span>
			<span aria-hidden="true">↗</span>
		</a>
	</div>
</section>
