<script lang="ts">
	import { contact, CV_PATH, GITHUB_URL, EMAIL } from '$lib/content';
	import { t } from '$lib/state/ui.svelte';
	import GlowField from './GlowField.svelte';
</script>

<section id="contact" class="band" aria-labelledby="contact-title">
	<GlowField variant="glow--low" />

	<div class="wrap">
		<div class="contact">
			<p class="kicker"><b>{contact.num}</b> / {t(contact.kicker)}</p>
			<h2 class="h2" id="contact-title">{t(contact.title)}</h2>
			<p class="deck">{t(contact.line)}</p>

			<a class="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

			<div class="hero-ctas">
				<a class="pill pill--signal" href={CV_PATH}>{t(contact.cv)}</a>
				<a class="pill pill--ghost" href={GITHUB_URL} target="_blank" rel="noreferrer noopener">
					GitHub
					<span aria-hidden="true">↗</span>
				</a>
			</div>
		</div>
	</div>
</section>
