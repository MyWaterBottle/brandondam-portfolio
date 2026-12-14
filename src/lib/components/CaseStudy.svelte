<script lang="ts">
	import { projects, owncycle, OWNCYCLE_URL, OWNCYCLE_REPO, OWNCYCLE_PROOF } from '$lib/content';
	import { t } from '$lib/state/ui.svelte';
	import OwnCycleMockup from './OwnCycleMockup.svelte';

	const cap = projects.capacity;
	const dw = projects.dwella;

	const tabs = owncycle.tabs;
	let active = $state(0);

	interface Token {
		text: string;
		cls: string;
	}

	const KEYWORDS =
		/\b(?:EXCLUDE|USING|WITH|AND|SELECT|FOR|NO|KEY|UPDATE|gist|btree_gist|daterange)\b/;
	const RE = new RegExp(`('(?:[^']*)')|(${KEYWORDS.source})|([→·…]+)`, 'g');

	function tint(line: string): Token[] {
		const out: Token[] = [];
		let last = 0;
		let match: RegExpExecArray | null;
		RE.lastIndex = 0;
		while ((match = RE.exec(line)) !== null) {
			if (match.index > last) out.push({ text: line.slice(last, match.index), cls: '' });
			out.push({
				text: match[0],
				cls: match[1] ? 'tk-s' : match[2] ? 'tk-k' : 'tk-p'
			});
			last = match.index + match[0].length;
		}
		if (last < line.length) out.push({ text: line.slice(last, line.length), cls: '' });
		return out;
	}

	function onkeydown(event: KeyboardEvent, i: number): void {
		const n = tabs.length;
		let next: number | null = null;
		if (event.key === 'ArrowRight') next = (i + 1) % n;
		else if (event.key === 'ArrowLeft') next = (i - 1 + n) % n;
		else if (event.key === 'Home') next = 0;
		else if (event.key === 'End') next = n - 1;
		if (next === null) return;
		event.preventDefault();
		active = next;
		const list = (event.currentTarget as HTMLElement).closest('[role="tablist"]');
		list?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
	}
</script>

<section id="projets" class="band" aria-labelledby="oc-title">
	<div class="wrap">
		<div class="section-head section-head--tight">
			<p class="kicker">{t(projects.kicker)}</p>
		</div>

		<div class="cs-grid">
			<div class="cs-visual">
				<div class="cs-phone-box">
					<span class="live-chip"><i aria-hidden="true"></i>LIVE</span>
					<div class="phone">
						<div class="phone-inner">
							<OwnCycleMockup mode="full" />
						</div>
					</div>
				</div>

				<div class="stat-strip">
					{#each owncycle.strip as stat (stat.label.fr)}
						<b>{stat.value}</b>
						<span>{t(stat.label)}</span>
					{/each}
				</div>
			</div>

			<div class="cs-body">
				<span class="badge">
					<i class="dot" aria-hidden="true"></i>
					{t(owncycle.badge)}
				</span>

				<h2 class="h2" id="oc-title">{owncycle.name}</h2>
				<p class="deck">{t(owncycle.problem)}</p>
				<p class="deck">{t(owncycle.decision)}</p>

				<div class="stackitems">
					{#each owncycle.stack as item (item)}
						<span class="chip">{item}</span>
					{/each}
				</div>

				<div class="tabs" role="tablist" aria-label="OwnCycle">
					{#each tabs as tab, i (tab.id)}
						<button
							type="button"
							role="tab"
							id={`oc-tab-${tab.id}`}
							class="tab"
							aria-selected={active === i}
							aria-controls={`oc-panel-${tab.id}`}
							tabindex={active === i ? 0 : -1}
							onclick={() => (active = i)}
							onkeydown={(event) => onkeydown(event, i)}
						>
							{tab.label}
						</button>
					{/each}
				</div>

				<div class="panel-min">
					{#each tabs as tab, i (tab.id)}
						<div
							class="tpanel"
							role="tabpanel"
							id={`oc-panel-${tab.id}`}
							aria-labelledby={`oc-tab-${tab.id}`}
							hidden={active !== i}
						>
							<p class="claim">{t(tab.claim)}</p>
							<div class="receipt">
								{#each tab.receipt as line (line)}
									<span class="receipt-line"
										>{#each tint(line) as token, k (k)}<span class={token.cls}>{token.text}</span
											>{/each}</span
									>
								{/each}
							</div>
							<p class="note">{t(tab.note)}</p>
							<div class="tab-proofs">
								{#each tab.proofs as proof (proof.url)}
									<a
										class="ev-proof"
										href={proof.url}
										target="_blank"
										rel="noreferrer noopener"
									>
										{proof.label}
										<span aria-hidden="true">↗</span>
									</a>
								{/each}
							</div>
						</div>
					{/each}
				</div>

				<div class="limits">
					<p class="limits-title">{t(owncycle.limits.title)}</p>
					<p class="limits-body">
						{t(owncycle.limits.body)}
						<a
							class="limits-link"
							href={OWNCYCLE_PROOF.securityDoc}
							target="_blank"
							rel="noreferrer noopener"
						>
							{t(owncycle.limits.doc)}
							<span aria-hidden="true">↗</span>
						</a>
					</p>
				</div>

				<div class="cs-links">
					<a class="link" href={OWNCYCLE_URL} target="_blank" rel="noreferrer noopener">
						{t(owncycle.links.live)}
						<span aria-hidden="true">↗</span>
					</a>
					<a class="link" href={OWNCYCLE_REPO} target="_blank" rel="noreferrer noopener">
						{t(owncycle.links.code)}
						<span aria-hidden="true">↗</span>
					</a>
				</div>
			</div>
		</div>

		<div class="section-head section-head--tight projects-sub">
			<h2 class="h2" id="bento-title">{t(projects.sub)}</h2>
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
				</div>
			</article>
		</div>
	</div>
</section>
