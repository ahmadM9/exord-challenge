<script lang="ts">
	import type { ContrastMode } from '../types.js';
	import { getState, updateFeature } from '../state.svelte.js';
	import { setFeatureCSS, removeFeatureCSS } from '../injector.js';

	const state = getState();

	const MODES: { value: ContrastMode; label: string }[] = [
		{ value: 'none', label: 'None' },
		{ value: 'high', label: 'High' },
		{ value: 'dark', label: 'Dark' },
		{ value: 'inverted', label: 'Inverted' }
	];

	// Filter must go on #a11y-page-content (not body/html) to avoid
	// breaking position:fixed on the widget. The layout wraps page
	// content in <div id="a11y-page-content"> with the widget outside it.
	const PAGE = `#a11y-page-content`;
	const MEDIA_INSIDE = `#a11y-page-content`;

	function getContrastCSS(mode: ContrastMode): string {
		switch (mode) {
			case 'high':
				return `
					${PAGE} {
						filter: contrast(1.75) saturate(1.2) !important;
					}
					${MEDIA_INSIDE} img,
					${MEDIA_INSIDE} video,
					${MEDIA_INSIDE} svg {
						filter: contrast(0.57) saturate(0.83) !important;
					}
				`;
			case 'dark':
				return `
					body {
						background-color: #121212 !important;
					}
					${PAGE} {
						filter: invert(1) hue-rotate(180deg) !important;
					}
					${MEDIA_INSIDE} img,
					${MEDIA_INSIDE} video,
					${MEDIA_INSIDE} canvas,
					${MEDIA_INSIDE} svg,
					${MEDIA_INSIDE} [style*="background-image"] {
						filter: invert(1) hue-rotate(180deg) !important;
					}
				`;
			case 'inverted':
				return `
					body {
						background-color: #000000 !important;
					}
					${PAGE} {
						filter: invert(1) !important;
					}
					${MEDIA_INSIDE} img,
					${MEDIA_INSIDE} video,
					${MEDIA_INSIDE} canvas,
					${MEDIA_INSIDE} svg {
						filter: invert(1) !important;
					}
				`;
			default:
				return '';
		}
	}

	$effect(() => {
		const css = getContrastCSS(state.contrastMode);
		if (css) {
			setFeatureCSS('contrastMode', css);
		} else {
			removeFeatureCSS('contrastMode');
		}
	});
</script>

<div class="rounded-a11y border border-a11y-border px-3 py-2.5">
	<div class="mb-2 flex flex-col gap-0.5">
		<span class="text-sm font-medium text-a11y-text">Contrast Mode</span>
		<span class="text-xs text-a11y-muted">Adjust page contrast and colors</span>
	</div>
	<fieldset aria-label="Contrast mode" class="grid grid-cols-4 gap-1">
		{#each MODES as mode (mode.value)}
			<label
				class="cursor-pointer rounded-lg border px-2 py-1.5 text-center text-xs font-medium transition-colors {state.contrastMode ===
				mode.value
					? 'border-a11y-toggle-on bg-a11y-toggle-on text-white'
					: 'border-a11y-border text-a11y-text hover:bg-a11y-hover'}"
			>
				<input
					type="radio"
					name="contrastMode"
					value={mode.value}
					checked={state.contrastMode === mode.value}
					onchange={() => updateFeature('contrastMode', mode.value)}
					class="sr-only"
				/>
				{mode.label}
			</label>
		{/each}
	</fieldset>
</div>
