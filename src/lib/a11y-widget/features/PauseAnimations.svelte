<script lang="ts">
	import { getState, updateFeature } from '../state.svelte.js';
	import { setFeatureCSS, removeFeatureCSS } from '../injector.js';

	const state = getState();

	$effect(() => {
		if (state.pauseAnimations) {
			setFeatureCSS(
				'pauseAnimations',
				`
				body:not([data-a11y-widget]) *,
				body:not([data-a11y-widget]) *::before,
				body:not([data-a11y-widget]) *::after {
					animation-duration: 0.001ms !important;
					animation-iteration-count: 1 !important;
					transition-duration: 0.001ms !important;
					scroll-behavior: auto !important;
				}
			`
			);
			document.querySelectorAll('video, audio').forEach((el) => {
				(el as HTMLMediaElement).pause();
			});
		} else {
			removeFeatureCSS('pauseAnimations');
		}
	});
</script>

<button
	role="switch"
	aria-checked={state.pauseAnimations}
	class="flex w-full items-center justify-between rounded-a11y border border-a11y-border px-3 py-2.5 text-left transition-colors hover:bg-a11y-hover"
	onclick={() => updateFeature('pauseAnimations', !state.pauseAnimations)}
>
	<div class="flex flex-col gap-0.5">
		<span class="text-sm font-medium text-a11y-text">Pause Animations</span>
		<span class="text-xs text-a11y-muted">Stop all animations and media playback</span>
	</div>
	<div
		class="relative h-5 w-9 shrink-0 rounded-full transition-colors {state.pauseAnimations
			? 'bg-a11y-toggle-on'
			: 'bg-a11y-toggle-off'}"
	>
		<div
			class="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform {state.pauseAnimations
				? 'translate-x-4'
				: 'translate-x-0'}"
		></div>
	</div>
</button>
