<script lang="ts">
	import { mock } from '$lib/content';
	import { t } from '$lib/state/ui.svelte';

	type Mode = 'compact' | 'full';
	let { mode = 'compact' }: { mode?: Mode } = $props();

	const RADIUS = 52;
	const CIRC = 2 * Math.PI * RADIUS;
	const PROGRESS = 0.5;

	let flow = $state<(typeof mock.flows)[number]['key']>('light');
	let view = $state<'private' | 'shared'>('private');
</script>

<!-- OwnCycle UI reproduction — authentic tokens, demo state only, no user data. -->
<div class="oc">
	<div class="oc-head">
		<svg width="15" height="15" viewBox="0 0 32 32" aria-hidden="true">
			<rect width="32" height="32" rx="8" fill="#FAF9F7" />
			<circle cx="16" cy="16" r="9.5" fill="none" stroke="#A63D38" stroke-width="3" />
			<circle cx="16" cy="16" r="2.5" fill="#A63D38" />
		</svg>
		<span class="oc-name">{mock.appName}</span>
		<span class="oc-badge" class:oc-badge--shared={view === 'shared'}>
			<svg width="9" height="9" viewBox="0 0 24 24" fill="none" aria-hidden="true">
				<rect x="4.5" y="10.5" width="15" height="10" rx="2.4" stroke="currentColor" stroke-width="2" />
				<path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5" stroke="currentColor" stroke-width="2" />
			</svg>
			{t(view === 'private' ? mock.privateBadge : mock.sharedBadge)}
		</span>
	</div>

	{#if mode === 'full'}
		<div class="oc-views">
			<button
				type="button"
				class="oc-tab"
				aria-pressed={view === 'private'}
				onclick={() => (view = 'private')}>{t(mock.views.private)}</button
			>
			<button
				type="button"
				class="oc-tab"
				aria-pressed={view === 'shared'}
				onclick={() => (view = 'shared')}>{t(mock.views.shared)}</button
			>
		</div>
	{/if}

	<div class="oc-arc">
		<div class="oc-arc-box">
			<svg viewBox="0 0 120 120" aria-hidden="true">
				<circle cx="60" cy="60" r={RADIUS} fill="none" stroke-width="10" class="oc-arc-track" />
				<circle
					cx="60"
					cy="60"
					r={RADIUS}
					fill="none"
					stroke-width="10"
					stroke-linecap="round"
					class="oc-arc-progress"
					stroke-dasharray={CIRC.toFixed(2)}
					stroke-dashoffset={(CIRC * (1 - PROGRESS)).toFixed(2)}
				/>
			</svg>
			<div class="oc-arc-center">
				<span class="oc-day">{t(mock.day)}</span>
				<span class="oc-cap">{t(mock.caption)}</span>
			</div>
		</div>
	</div>

	{#if mode === 'full'}
		<div class="oc-note">
			<span class="oc-lock" aria-hidden="true">
				<svg width="11" height="11" viewBox="0 0 24 24" fill="none">
					<rect x="4.5" y="10.5" width="15" height="10" rx="2.4" stroke="currentColor" stroke-width="2" />
					<path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5" stroke="currentColor" stroke-width="2" />
				</svg>
			</span>
			<span>
				<span class="oc-note-title">{t(mock.noteTitle)}</span>
				<span class="oc-note-body">· {t(mock.noteBody)}</span>
			</span>
		</div>
		<div class="oc-share">
			<p>
				<strong>{t(mock.shareTitle)}</strong>
				{t(mock.shareBody)}
			</p>
			<span class="oc-badge oc-badge--shared">{t(mock.sharedBadge)}</span>
		</div>
	{/if}

	<div class="oc-chips">
		{#each mock.flows as f (f.key)}
			<button
				type="button"
				class="oc-chip"
				data-state={f.key}
				aria-pressed={flow === f.key}
				onclick={() => (flow = f.key)}>{t(f.label)}</button
			>
		{/each}
	</div>

	{#if mode === 'full'}
		<div class="oc-nav">
			{#each mock.nav as label, i (i)}
				<span data-on={i === 0}>{t(label)}</span>
			{/each}
		</div>
	{/if}
</div>
