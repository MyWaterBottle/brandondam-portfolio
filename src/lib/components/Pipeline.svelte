<script lang="ts">
	import { pipeline, OWNCYCLE_REPO, type T } from '$lib/content';
	import { t } from '$lib/state/ui.svelte';
	import GlowField from './GlowField.svelte';

	const nodes = pipeline.nodes;
	let active = $state(0);
	const pct = $derived(active / (nodes.length - 1));

	function onkeydown(event: KeyboardEvent, i: number): void {
		const n = nodes.length;
		let next: number | null = null;
		if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (i + 1) % n;
		else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (i - 1 + n) % n;
		else if (event.key === 'Home') next = 0;
		else if (event.key === 'End') next = n - 1;
		if (next === null) return;
		event.preventDefault();
		active = next;
		const list = (event.currentTarget as HTMLElement).closest('[role="tablist"]');
		list?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
	}

	function txt(item: string | T): string {
		return typeof item === 'string' ? item : t(item);
	}
</script>

<section id="pipeline" class="band band--elev" aria-labelledby="pipe-title">
	<GlowField variant="glow--low" />

	<div class="wrap">
		<div class="section-head">
			<p class="kicker"><b>{pipeline.num}</b> / {t(pipeline.kicker)}</p>
			<h2 class="h2" id="pipe-title">{t(pipeline.title)}</h2>
			<p class="deck">{t(pipeline.deck)}</p>
		</div>

		<div class="pipe-grid">
			<div class="pipe-left">
				<div
					class="rail hidden md:grid"
					role="tablist"
					aria-label={t(pipeline.labels.rule)}
					style={`--p:${pct}`}
				>
					<div class="rail-track" aria-hidden="true"></div>
					<div class="rail-fill" aria-hidden="true"></div>

					{#each nodes as node, i (node.id)}
						<button
							type="button"
							role="tab"
							id={`pipe-tab-${node.id}`}
							class="pnode"
							aria-selected={active === i}
							aria-controls={`pipe-panel-${node.id}`}
							tabindex={active === i ? 0 : -1}
							data-done={i <= active}
							onclick={() => (active = i)}
							onkeydown={(event) => onkeydown(event, i)}
						>
							<span class="pnode-dot">{node.num}</span>
							<span class="pnode-name">{node.name}</span>
							<span class="pnode-sub">{t(node.sub)}</span>
						</button>
					{/each}
				</div>

				<div class="stepper md:hidden">
					{#each nodes as node, i (node.id)}
						<div class="step" data-active={active === i}>
							<button
								type="button"
								class="step-head"
								aria-expanded={active === i}
								onclick={() => (active = i)}
							>
								<span class="step-num">{node.num}</span>
								<span>
									<span class="step-title">{node.name}</span>
									<span class="step-sub"> — {t(node.sub)}</span>
								</span>
							</button>
							<div class="step-body">
								<div>
									<div class="ev-rule">{t(node.rule)}</div>
									<p class="ev-block">{t(node.blocks)}</p>
								</div>
							</div>
						</div>
					{/each}
				</div>

				<div class="strip">
					{#each pipeline.strip as item, i (i)}
						<b>{txt(item)}</b>
					{/each}
				</div>
			</div>

			<div class="evidence tile hidden md:flex">
				{#each nodes as node, i (node.id)}
					<div
						class="ev-panel"
						role="tabpanel"
						id={`pipe-panel-${node.id}`}
						aria-labelledby={`pipe-tab-${node.id}`}
						hidden={active !== i}
					>
						<div class="ev-row">
							<span class="ev-label">{t(pipeline.labels.rule)}</span>
							<div class="ev-rule">{t(node.rule)}</div>
						</div>
						<div class="ev-row">
							<span class="ev-label">{t(pipeline.labels.blocks)}</span>
							<p class="ev-block">{t(node.blocks)}</p>
						</div>
						<div class="ev-row">
							<span class="ev-label">{t(pipeline.labels.proof)}</span>
							<a
								class="ev-proof"
								href={OWNCYCLE_REPO}
								target="_blank"
								rel="noreferrer noopener"
							>
								{t(node.proof)}
								<span aria-hidden="true">↗</span>
							</a>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
