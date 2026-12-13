<script lang="ts">
	import { infra } from '$lib/content';
	import { t } from '$lib/state/ui.svelte';

	const d = infra.diagram;
	const metrics = infra.metrics;
</script>

<section id="infra" class="band" aria-labelledby="infra-title">
<div class="wrap">
	<div class="section-head">
		<p class="kicker">{t(infra.kicker)}</p>
		<h2 class="h2" id="infra-title">{t(infra.title)}</h2>
		<p class="deck">{t(infra.deck)}</p>
	</div>

	<div class="topo-wrap">
		<div class="topo-desktop">
			<svg class="topo" viewBox="0 0 960 330" role="img" aria-labelledby="topo-t topo-d">
				<title id="topo-t">{t(d.title)}</title>
				<desc id="topo-d">{t(d.desc)}</desc>

				<!-- main public chain -->
				<g class="tnode" data-id="net">
					<rect x="8" y="48" width="104" height="56" rx="12" />
					<text x="60" y="80" text-anchor="middle">{t(d.internet)}</text>
				</g>

				<g class="tnode" data-id="fw">
					<rect x="144" y="44" width="144" height="64" rx="12" />
					<text x="216" y="72" text-anchor="middle">{t(d.firewall)}</text>
					<text x="216" y="89" text-anchor="middle" class="sub">{t(d.firewallSub)}</text>
				</g>

				<g class="tnode" data-id="vps">
					<rect x="320" y="16" width="300" height="144" rx="14" />
					<text x="470" y="40" text-anchor="middle">{t(d.vps)}</text>
					<text x="470" y="56" text-anchor="middle" class="sub">{t(d.vpsSub)}</text>
					<g class="tenant"><rect x="330" y="70" width="132" height="30" rx="8" /><text
							x="396"
							y="89"
							text-anchor="middle"
							class="sub">tenant 1</text
						></g>
					<g class="tenant"><rect x="466" y="70" width="132" height="30" rx="8" /><text
							x="532"
							y="89"
							text-anchor="middle"
							class="sub">tenant 2</text
						></g>
					<g class="tenant"><rect x="330" y="106" width="132" height="30" rx="8" /><text
							x="396"
							y="125"
							text-anchor="middle"
							class="sub">tenant 3</text
						></g>
					<g class="tenant"><rect x="466" y="106" width="132" height="30" rx="8" /><text
							x="532"
							y="125"
							text-anchor="middle"
							class="sub">tenant 4</text
						></g>
				</g>

				<g class="tnode" data-id="home">
					<rect x="682" y="30" width="270" height="96" rx="12" />
					<text x="700" y="66">{t(d.home)}</text>
					<text x="700" y="84" class="sub">{t(d.homeSub)}</text>
				</g>

				<!-- public links -->
				<path class="edge" data-via="net fw" d="M112 76H144" />
				<path class="edge" data-via="fw vps" d="M288 76H320" />
				<path class="edge" data-via="vps home" d="M620 76H682" />
				<path class="arrow" data-via="fw" d="M144 76l-7-4v8z" />
				<path class="arrow" data-via="vps" d="M320 76l-7-4v8z" />
				<path class="arrow" data-via="home" d="M682 76l-7-4v8z" />

				<!-- wake-on-lan lane -->
				<g class="tnode" data-id="wake">
					<rect x="8" y="214" width="118" height="56" rx="12" />
					<text x="24" y="246">{t(d.operator)}</text>
					<rect x="176" y="214" width="190" height="56" rx="12" />
					<text x="192" y="240">{t(d.wake)}</text>
					<text x="192" y="257" class="sub">{t(d.wakeSub)}</text>
					<path class="edge" data-via="wake" d="M126 242H176" />
					<path class="arrow" data-via="wake" d="M176 242l-7-4v8z" />
					<path class="edge" data-via="wake home" d="M366 242H812V126" />
					<path class="arrow" data-via="home" d="M812 126l-4 7h8z" />
				</g>

				<!-- admin lane -->
				<g class="tnode" data-id="admin">
					<text x="8" y="301" class="sub">{t(d.admin)}</text>
					<path class="edge edge--admin" data-via="admin vps" d="M252 306H470V160" />
					<path class="arrow" data-via="vps" d="M470 160l-4 7h8z" />
				</g>
			</svg>

			<ol class="sr-only">
				<li>{t(d.internet)} → {t(d.firewall)} ({t(d.firewallSub)})</li>
				<li>{t(d.vps)} : {t(d.vpsSub)}</li>
				<li>{t(d.home)} : {t(d.homeSub)}</li>
				<li>{t(d.admin)}</li>
				<li>{t(d.operator)} → {t(d.wake)} → {t(d.home)}</li>
			</ol>
		</div>

		<div class="topo-mobile">
			<div class="flow-mobile">
				<div class="flow-step">
					<span class="flow-idx" aria-hidden="true">→</span>
					<div>
						<div class="flow-title">{t(d.internet)}</div>
						<div class="flow-sub">{t(d.firewall)} · {t(d.firewallSub)}</div>
					</div>
				</div>
				<div class="flow-step">
					<span class="flow-idx" aria-hidden="true">→</span>
					<div>
						<div class="flow-title">{t(d.vps)}</div>
						<div class="flow-sub">{t(d.vpsSub)}</div>
					</div>
				</div>
				<div class="flow-step">
					<span class="flow-idx" aria-hidden="true">→</span>
					<div>
						<div class="flow-title">{t(d.home)}</div>
						<div class="flow-sub">{t(d.homeSub)}</div>
					</div>
				</div>
				<div class="flow-step">
					<span class="flow-idx" aria-hidden="true">↳</span>
					<div>
						<div class="flow-sub">{t(d.admin)}</div>
					</div>
				</div>
				<div class="flow-step">
					<span class="flow-idx" aria-hidden="true">↳</span>
					<div>
						<div class="flow-sub">{t(d.operator)} → {t(d.wake)} · {t(d.wakeSub)}</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	<div class="metrics">
		{#each metrics as metric (metric.label.fr)}
			<span class="metric"><b>{metric.value}</b> {t(metric.label)}</span>
		{/each}
	</div>

	<p class="footnote">{t(infra.note)}</p>
</div>
</section>
