<script lang="ts">
	import { getState, updateFeature } from '../state.svelte.js';
	import { setFeatureCSS, removeFeatureCSS } from '../injector.js';

	const state = getState();

	$effect(() => {
		if (state.highlightLinks) {
			setFeatureCSS(
				'highlightLinks',
				`
				body:not([data-a11y-widget]) a,
				body:not([data-a11y-widget]) [role="link"] {
					text-decoration: underline !important;
					text-decoration-thickness: 2px !important;
					text-underline-offset: 3px !important;
					outline: 2px solid currentColor !important;
					outline-offset: 2px !important;
					border-radius: 2px !important;
				}
			`
			);
		} else {
			removeFeatureCSS('highlightLinks');
		}
	});
</script>

<button
	role="switch"
	aria-checked={state.highlightLinks}
	class="flex w-full items-center justify-between rounded-a11y border border-a11y-border px-3 py-2.5 text-left transition-colors hover:bg-a11y-hover"
	onclick={() => updateFeature('highlightLinks', !state.highlightLinks)}
>
	<div class="flex flex-col gap-0.5">
		<span class="text-sm font-medium text-a11y-text">Highlight Links</span>
		<span class="text-xs text-a11y-muted">Make links more visible</span>
	</div>
	<div
		class="relative h-5 w-9 shrink-0 rounded-full transition-colors {state.highlightLinks
			? 'bg-a11y-toggle-on'
			: 'bg-a11y-toggle-off'}"
	>
		<div
			class="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform {state.highlightLinks
				? 'translate-x-4'
				: 'translate-x-0'}"
		></div>
	</div>
</button>
