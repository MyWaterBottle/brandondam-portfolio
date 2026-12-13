<script lang="ts">
	import { content, CV_PATH, GITHUB_URL, EMAIL } from '$lib/content';
	import { ui } from '$lib/ui.svelte';

	const c = $derived(content[ui.lang]);
	const isFr = $derived(ui.lang === 'fr');
	const cvHref = CV_PATH;
	const mailHref = `mailto:${EMAIL}`;

	$effect(() => {
		document.documentElement.lang = ui.lang === 'fr' ? 'fr-CA' : 'en-CA';
	});

	function isExternal(href: string): boolean {
		return href.startsWith('http');
	}
</script>

<svelte:head>
	<title>{c.meta.title}</title>
	<meta name="description" content={c.meta.description} />
	<meta property="og:title" content={c.meta.title} />
	<meta property="og:description" content={c.meta.description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://brandondam.dev/" />
	<link rel="canonical" href="https://brandondam.dev/" />
</svelte:head>

<header class="sticky top-0 z-50 border-b border-rule bg-paper/85 backdrop-blur-md">
	<div class="mx-auto flex max-w-6xl flex-wrap items-center px-5 sm:px-8">
		<div class="flex h-14 items-center gap-2 sm:h-16">
			<a href="#top" class="flex items-center gap-2">
				<span class="size-1.5 rounded-full bg-accent"></span>
				<span class="font-mono text-[13px] tracking-tight">brandondam.dev</span>
			</a>
		</div>

		<nav
			class="order-last -mt-0.5 flex w-full items-center gap-5 overflow-x-auto pb-2.5 md:order-none md:ml-7 md:w-auto md:gap-6 md:overflow-visible md:pb-0"
			aria-label="Sections"
		>
			{#each c.nav.links as link (link.href)}
				<a
					href={link.href}
					class="font-mono text-[10.5px] whitespace-nowrap uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink md:font-sans md:text-[13px] md:normal-case md:tracking-normal"
					>{link.label}</a
				>
			{/each}
		</nav>

		<div class="ml-auto flex h-14 items-center gap-2 sm:h-16">
			<div class="flex items-center rounded-full border border-rule bg-surface p-0.5">
				<button
					type="button"
					onclick={() => (ui.lang = 'fr')}
					aria-pressed={isFr}
					class="rounded-full px-2.5 py-1 font-mono text-[11px] tracking-wide transition-colors {isFr
						? 'bg-ink text-paper'
						: 'text-muted hover:text-ink'}">FR</button
				>
				<button
					type="button"
					onclick={() => (ui.lang = 'en')}
					aria-pressed={!isFr}
					class="rounded-full px-2.5 py-1 font-mono text-[11px] tracking-wide transition-colors {!isFr
						? 'bg-ink text-paper'
						: 'text-muted hover:text-ink'}">EN</button
				>
			</div>

			<a
				href={cvHref}
				class="inline-flex items-center rounded-full bg-ink px-3 py-2 text-[12px] font-medium whitespace-nowrap text-paper transition-colors hover:bg-accent sm:px-3.5 sm:text-[13px]"
			>
				{c.nav.cv}
			</a>
		</div>
	</div>
</header>

<main id="top">
	<!-- HERO -->
	<section class="border-b border-rule">
		<div class="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-20">
			<p class="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{c.hero.location}</p>
			<h1 class="mt-6 text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-6xl">
				{c.hero.name}
			</h1>
			<p class="mt-4 text-lg text-ink/80 sm:text-xl">{c.hero.role}</p>
			<p class="mt-7 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
				{c.hero.positioning}
			</p>

			<div class="mt-9 flex flex-wrap items-center gap-2.5">
				{#each c.hero.pills as pill, i (pill.href)}
					<a
						href={pill.href}
						target={isExternal(pill.href) ? '_blank' : undefined}
						rel={isExternal(pill.href) ? 'noreferrer noopener' : undefined}
						class="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors sm:text-sm {i ===
						0
							? 'bg-ink text-paper hover:bg-accent'
							: 'border border-rule bg-surface text-ink hover:border-accent/40 hover:bg-accent-wash'}"
					>
						{pill.label}
						{#if isExternal(pill.href)}
							<span aria-hidden="true" class="font-mono text-[10px] opacity-50">↗</span>
						{/if}
					</a>
				{/each}
			</div>
		</div>
	</section>

	<!-- 01 AI -->
	<section id="ia" class="border-b border-rule">
		<div class="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
			<p class="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{c.ai.kicker}</p>
			<h2 class="mt-4 text-2xl font-semibold tracking-tight sm:text-[2rem]">{c.ai.title}</h2>
			<p class="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{c.ai.intro}</p>

			<div
				class="mt-10 grid gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3"
			>
				{#each c.ai.cards as card, i (String(i))}
					<article class="group bg-surface p-6 sm:p-7">
						<div class="flex items-center gap-2">
							<span
								class="rounded border border-rule bg-paper px-1.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-muted"
								>{card.tag}</span
							>
						</div>
						<h3 class="mt-4 text-[17px] leading-snug font-semibold tracking-tight">
							{card.title}
						</h3>
						<p class="mt-2.5 text-[14px] leading-relaxed text-muted">{card.body}</p>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- 02 PROJECTS -->
	<section id="projets" class="border-b border-rule">
		<div class="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
			<p class="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{c.projects.kicker}</p>
			<h2 class="mt-4 text-2xl font-semibold tracking-tight sm:text-[2rem]">{c.projects.title}</h2>
			<p class="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{c.projects.intro}</p>

			<div class="mt-10 space-y-6">
				{#each c.projects.items as project, index (project.id)}
					<article
						class="rounded-lg border border-rule bg-surface p-6 transition-colors sm:p-8 {index === 0
							? 'border-ink/15'
							: ''}"
					>
						<div class="flex flex-wrap items-center gap-x-3 gap-y-2">
							<span
								class="rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase {index ===
								0
									? 'border-accent/25 bg-accent-wash text-accent-ink'
									: 'border-rule bg-paper text-muted'}"
							>
								{project.badge}
							</span>
							<span class="font-mono text-[10px] text-muted/70">0{index + 1}</span>
						</div>

						<div class="mt-4 grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
							<div>
								<h3 class="text-xl font-semibold tracking-tight sm:text-2xl">{project.name}</h3>
								<p class="mt-2 text-[15px] leading-relaxed text-ink/75">{project.subtitle}</p>
								<p class="mt-4 text-[14px] leading-relaxed text-muted">{project.summary}</p>

								<ul class="mt-5 flex flex-wrap gap-1.5">
									{#each project.stack as tech, i (tech + i)}
										<li
											class="rounded border border-rule bg-paper px-2 py-1 font-mono text-[11px] text-ink/70"
										>
											{tech}
										</li>
									{/each}
								</ul>

								{#if project.links.length > 0}
									<div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
										{#each project.links as link (link.href)}
											<a
												href={link.href}
												target={isExternal(link.href) ? '_blank' : undefined}
												rel={isExternal(link.href) ? 'noreferrer noopener' : undefined}
												class="group inline-flex items-center gap-1.5 text-[13px] font-medium text-accent underline-offset-4 hover:underline"
											>
												{link.label}
												<span aria-hidden="true" class="font-mono text-[10px] opacity-60"
													>{isExternal(link.href) ? '↗' : '→'}</span
												>
											</a>
										{/each}
									</div>
								{/if}
							</div>

							<ul class="space-y-3 border-t border-rule pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
								{#each project.highlights as point, i (String(i))}
									<li class="flex gap-2.5 text-[13.5px] leading-relaxed text-muted">
										<span aria-hidden="true" class="mt-[7px] size-1 shrink-0 rounded-full bg-accent/60"
										></span>
										<span>{point}</span>
									</li>
								{/each}
							</ul>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- 03 INFRA -->
	<section id="infra" class="border-b border-rule bg-paper">
		<div class="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
			<div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
				<div class="lg:sticky lg:top-24 lg:self-start">
					<p class="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{c.infra.kicker}</p>
					<h2 class="mt-4 text-2xl font-semibold tracking-tight sm:text-[2rem]">{c.infra.title}</h2>
					<p class="mt-4 text-[15px] leading-relaxed text-muted">{c.infra.intro}</p>
					<blockquote class="mt-7 border-l-2 border-accent/40 pl-4">
						<p class="font-mono text-[12px] leading-relaxed text-accent-ink">{c.infra.quote}</p>
					</blockquote>
					<p class="mt-7 text-[12.5px] leading-relaxed text-muted/90">{c.infra.note}</p>
				</div>

				<ul class="divide-y divide-rule border-y border-rule">
					{#each c.infra.points as point, i (String(i))}
						<li class="py-5">
							<h3 class="text-[15px] font-semibold tracking-tight">{point.title}</h3>
							<p class="mt-1.5 text-[13.5px] leading-relaxed text-muted">{point.body}</p>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>

	<!-- 04 STACK -->
	<section id="stack" class="border-b border-rule">
		<div class="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
			<p class="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{c.stack.kicker}</p>
			<h2 class="mt-4 text-2xl font-semibold tracking-tight sm:text-[2rem]">{c.stack.title}</h2>
			<p class="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{c.stack.intro}</p>

			<div class="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
				{#each c.stack.groups as group, i (String(i))}
					<div class="border-t border-rule pt-4">
						<h3 class="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
							{group.label}
						</h3>
						<ul class="mt-3 flex flex-wrap gap-1.5">
							{#each group.items as item, k (item + k)}
								<li class="rounded border border-rule bg-surface px-2 py-1 font-mono text-[11px] text-ink/75">
									{item}
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- 05 CONTACT -->
	<section id="contact">
		<div class="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
			<div class="rounded-lg border border-rule bg-surface p-7 sm:p-10">
				<p class="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{c.contact.kicker}</p>
				<h2 class="mt-4 text-2xl font-semibold tracking-tight sm:text-[2rem]">{c.contact.title}</h2>
				<p class="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{c.contact.body}</p>

				<div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
					<a
						href={mailHref}
						class="font-mono text-[15px] tracking-tight text-accent underline-offset-4 hover:underline sm:text-base"
					>
						{c.contact.email}
					</a>
					<a
						href={GITHUB_URL}
						target="_blank"
						rel="noreferrer noopener"
						class="text-[13px] text-muted underline-offset-4 hover:text-ink hover:underline"
					>
						{c.contact.github}
					</a>
					<a
						href={cvHref}
						class="rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper transition-colors hover:bg-accent"
					>
						{c.contact.cv}
					</a>
				</div>
			</div>
		</div>
	</section>
</main>

<footer class="border-t border-rule">
	<div
		class="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8"
	>
		<p class="max-w-lg leading-relaxed">{c.footer.note}</p>
		<p class="font-mono text-[11px] tracking-tight">{c.footer.meta}</p>
	</div>
</footer>
