<script lang="ts">
	import { work } from '$lib/content';
	import { ui } from '$lib/state/ui.svelte';
</script>

<section class="section" id="work">
	<h2 class="section-label">{work.label[ui.lang]}</h2>
	{#each work.items as item (item.title.en)}
		<article class="work-item">
			<div class="work-row">
				<h3 class="work-title">{item.title[ui.lang]}</h3>
				<span class="leader" aria-hidden="true"></span>
				{#if item.metaHref}
					<a class="work-meta" href={item.metaHref}>{item.meta[ui.lang]}</a>
				{:else}
					<p class="work-meta">{item.meta[ui.lang]}</p>
				{/if}
			</div>
			<p class="work-stack">{item.stack}</p>
			<p class="work-body">{item.body[ui.lang]}</p>
			{#if item.links}
				<p class="work-links">
					{#each item.links as link (link.href)}
						<a href={link.href}>{link.text}</a>
					{/each}
				</p>
			{/if}
		</article>
	{/each}
</section>
