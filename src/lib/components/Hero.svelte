<script lang="ts">
	import { hero, GITHUB_URL, OWNCYCLE_URL } from '$lib/content';
	import { t, cv } from '$lib/state/ui.svelte';
	import OwnCycleMockup from './OwnCycleMockup.svelte';
</script>

<section class="hero" aria-labelledby="hero-name">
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
				<a class="pill pill--ghost" href={cv()}>{t(hero.ctas.secondary)}</a>
				<a class="pill pill--text" href={GITHUB_URL} target="_blank" rel="noreferrer noopener">
					{t(hero.ctas.tertiary)}
					<span aria-hidden="true">↗</span>
				</a>
			</div>
		</div>

		<div class="hero-right">
			<div class="hero-phone">
				<span class="live-chip"><i aria-hidden="true"></i>{t(hero.live)}</span>
				<div class="phone">
					<div class="phone-inner">
						<OwnCycleMockup />
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
