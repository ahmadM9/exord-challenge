<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import AccessibilityWidget from '$lib/a11y-widget/AccessibilityWidget.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div id="a11y-page-content">
	{@render children()}
</div>
<AccessibilityWidget position="bottom-right" />
