<script lang="ts">
	import { getState, updateFeature } from '../state.svelte.js';
	import { setFeatureCSS, removeFeatureCSS } from '../injector.js';

	const state = getState();

	$effect(() => {
		if (state.contentSpacing) {
			setFeatureCSS(
				'contentSpacing',
				`
				body:not([data-a11y-widget]) *:not(code):not(pre):not(kbd) {
					line-height: 1.8 !important;
					letter-spacing: 0.12em !important;
					word-spacing: 0.16em !important;
				}
				body:not([data-a11y-widget]) p {
					margin-bottom: 2em !important;
				}
			`
			);
		} else {
			removeFeatureCSS('contentSpacing');
		}
	});
</script>

<button
	role="switch"
	aria-checked={state.contentSpacing}
	class="flex w-full items-center justify-between rounded-a11y border border-a11y-border px-3 py-2.5 text-left transition-colors hover:bg-a11y-hover"
	onclick={() => updateFeature('contentSpacing', !state.contentSpacing)}
>
	<div class="flex flex-col gap-0.5">
		<span class="text-sm font-medium text-a11y-text">Content Spacing</span>
		<span class="text-xs text-a11y-muted">Increase line, letter, and word spacing</span>
	</div>
	<div
		class="relative h-5 w-9 shrink-0 rounded-full transition-colors {state.contentSpacing
			? 'bg-a11y-toggle-on'
			: 'bg-a11y-toggle-off'}"
	>
		<div
			class="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform {state.contentSpacing
				? 'translate-x-4'
				: 'translate-x-0'}"
		></div>
	</div>
</button>
