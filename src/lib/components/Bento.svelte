<script lang="ts">
	import { projects } from '$lib/content';
	import { t } from '$lib/state/ui.svelte';

	const cap = projects.capacity;
	const dw = projects.dwella;
</script>

<section class="band band--elev" aria-labelledby="bento-title">
	<div class="wrap">
		<div class="section-head">
			<p class="kicker"><b>{projects.num}</b> / {t(projects.kicker)}</p>
			<h2 class="h2" id="bento-title">{t(projects.title)}</h2>
		</div>

		<div class="bento">
			<article class="tile bento-a">
				<div class="tile-pad">
					<span class="badge badge--quiet">{t(cap.badge)}</span>
					<h3 class="h3">{t(cap.name)}</h3>
					<p class="note">{t(cap.line)}</p>

					<div class="minis">
						{#each cap.minis as mini (mini.label.fr)}
							<div class="mini">
								<span class="mini-num">{mini.value}</span>
								<span class="mini-label">{t(mini.label)}</span>
							</div>
						{/each}
					</div>

					<svg
						class="gate"
						viewBox="0 0 240 34"
						preserveAspectRatio="xMinYMid meet"
						fill="none"
						aria-hidden="true"
					>
						<g stroke="currentColor" stroke-width="1.2">
							<rect x="2" y="4" width="30" height="6" rx="3" />
							<rect x="2" y="14" width="30" height="6" rx="3" />
							<rect x="2" y="24" width="30" height="6" rx="3" />
							<path d="M32 7h18l24 10M32 17h42M32 27h18l24-10M74 17h26" />
						</g>
						<g data-on="true" stroke="currentColor" stroke-width="1.4">
							<rect x="100" y="11" width="52" height="12" rx="6" />
							<rect x="162" y="10" width="34" height="14" rx="7" />
						</g>
						<path class="gate-arrow" d="M156 17l-5-3.2v6.4z" fill="currentColor" opacity="0.6" />
						<text x="196" y="21" fill="currentColor" font-size="9" opacity="0.5">→</text>
					</svg>

					<div class="tile-foot">
						<a class="link" href="#contact">
							{t(cap.cta)}
							<span aria-hidden="true">→</span>
						</a>
					</div>
				</div>
			</article>

			<article class="tile bento-b">
				<div class="tile-pad">
					<span class="badge badge--quiet">{t(dw.badge)}</span>
					<h3 class="h3">{dw.name}</h3>
					<p class="note">{t(dw.line)}</p>

					<div class="minis">
						{#each dw.minis as mini (mini.label.fr)}
							<div class="mini">
								<span class="mini-num">{mini.value}</span>
								<span class="mini-label">{t(mini.label)}</span>
							</div>
						{/each}
					</div>

					<p class="footnote">{t(dw.note)}</p>
				</div>
			</article>
		</div>
	</div>
</section>
