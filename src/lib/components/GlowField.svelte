<script lang="ts">
	interface Props {
		variant?: '' | 'glow--low';
	}
	let { variant = '' }: Props = $props();
</script>

<div class="glow {variant}" aria-hidden="true"></div>
