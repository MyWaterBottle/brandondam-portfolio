<script lang="ts">
	import { owncycle, OWNCYCLE_URL, OWNCYCLE_REPO } from '$lib/content';
	import { t } from '$lib/state/ui.svelte';
	import GlowField from './GlowField.svelte';
	import OwnCycleMockup from './OwnCycleMockup.svelte';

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
		if (last < line.length) out.push({ text: line.slice(last), cls: '' });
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
	<GlowField variant="glow--low" />

	<div class="wrap">
		<div class="section-head section-head--tight">
			<p class="kicker"><b>{owncycle.num}</b> / {t(owncycle.kicker)}</p>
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
						<div>
							<b>{stat.value}</b>
							<span>{t(stat.label)}</span>
						</div>
					{/each}
				</div>
			</div>

			<div class="cs-body">
				<span class="badge">
					<i class="dot" aria-hidden="true"></i>
					{t(owncycle.badge)}
				</span>

				<h2 class="h2" id="oc-title">{owncycle.name}</h2>
				<p class="deck">{t(owncycle.thesis)}</p>

				<div class="stackitems">
					{#each owncycle.stack as item (item)}
						<span class="chip">{item}</span>
					{/each}
				</div>

				<div class="tabs" role="tablist" aria-label="OwnCycle deep dive">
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
						</div>
					{/each}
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
	</div>
</section>
