<script lang="ts">
	import { hero, heroStats, CV_PATH, GITHUB_URL, OWNCYCLE_URL } from '$lib/content';
	import { t } from '$lib/state/ui.svelte';
	import GlowField from './GlowField.svelte';
	import StatTile from './StatTile.svelte';
	import OwnCycleMockup from './OwnCycleMockup.svelte';
</script>

<section class="hero" aria-labelledby="hero-name">
	<GlowField />

	<div class="wrap hero-grid">
		<div class="hero-left">
			<p class="kicker">{t(hero.eyebrow)}</p>
			<h1 class="h1" id="hero-name">{hero.name}</h1>
			<p class="hero-role">{t(hero.role)}</p>
			<p class="hero-lead">{t(hero.lead)}</p>

			<div class="hero-ctas">
				<a
					class="pill pill--signal"
					href={OWNCYCLE_URL}
					target="_blank"
					rel="noreferrer noopener"
				>
					{t(hero.ctas.primary)}
					<span aria-hidden="true">↗</span>
				</a>
				<a class="pill pill--ghost" href={CV_PATH}>{t(hero.ctas.secondary)}</a>
				<a class="pill pill--text" href={GITHUB_URL} target="_blank" rel="noreferrer noopener">
					{t(hero.ctas.tertiary)}
					<span aria-hidden="true">↗</span>
				</a>
			</div>
		</div>

		<div class="hero-right">
			<div class="slab">
				<div class="slab-phone tile">
					<span class="live-chip"><i aria-hidden="true"></i>{t(hero.live)}</span>
					<div class="phone">
						<div class="phone-inner">
							<OwnCycleMockup />
						</div>
					</div>
				</div>

				{#each heroStats as stat (stat.value)}
					<StatTile {stat} />
				{/each}
			</div>
		</div>
	</div>
</section>
