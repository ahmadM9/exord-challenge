<script lang="ts">
	import { getState, updateFeature } from '../state.svelte.js';
	import { setFeatureCSS, removeFeatureCSS } from '../injector.js';

	const fontUrl = new URL('../assets/OpenDyslexic-Regular.woff2', import.meta.url).href;
	const state = getState();

	$effect(() => {
		if (state.dyslexiaFont) {
			setFeatureCSS(
				'dyslexiaFont',
				`
				@font-face {
					font-family: 'OpenDyslexic';
					src: url('${fontUrl}') format('woff2');
					font-weight: normal;
					font-style: normal;
					font-display: swap;
				}
				body:not([data-a11y-widget]) *:not(code):not(pre):not(kbd):not(samp) {
					font-family: 'OpenDyslexic', sans-serif !important;
				}
			`
			);
		} else {
			removeFeatureCSS('dyslexiaFont');
		}
	});
</script>

<button
	role="switch"
	aria-checked={state.dyslexiaFont}
	class="flex w-full items-center justify-between rounded-a11y border border-a11y-border px-3 py-2.5 text-left transition-colors hover:bg-a11y-hover"
	onclick={() => updateFeature('dyslexiaFont', !state.dyslexiaFont)}
>
	<div class="flex flex-col gap-0.5">
		<span class="text-sm font-medium text-a11y-text">Dyslexia Font</span>
		<span class="text-xs text-a11y-muted">Switch to a dyslexia-friendly typeface</span>
	</div>
	<div
		class="relative h-5 w-9 shrink-0 rounded-full transition-colors {state.dyslexiaFont
			? 'bg-a11y-toggle-on'
			: 'bg-a11y-toggle-off'}"
	>
		<div
			class="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform {state.dyslexiaFont
				? 'translate-x-4'
				: 'translate-x-0'}"
		></div>
	</div>
</button>
