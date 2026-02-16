<script lang="ts">
	import { getState, updateFeature } from '../state.svelte.js';
	import { setFeatureCSS, removeFeatureCSS } from '../injector.js';
	import { getBigCursorCSS } from '../cursor.js';

	const state = getState();

	$effect(() => {
		if (state.bigCursor) {
			setFeatureCSS('bigCursor', getBigCursorCSS());
		} else {
			removeFeatureCSS('bigCursor');
		}
	});
</script>

<button
	role="switch"
	aria-checked={state.bigCursor}
	class="flex w-full items-center justify-between rounded-a11y border border-a11y-border px-3 py-2.5 text-left transition-colors hover:bg-a11y-hover"
	onclick={() => updateFeature('bigCursor', !state.bigCursor)}
>
	<div class="flex flex-col gap-0.5">
		<span class="text-sm font-medium text-a11y-text">Big Cursor</span>
		<span class="text-xs text-a11y-muted">Use a larger mouse pointer</span>
	</div>
	<div
		class="relative h-5 w-9 shrink-0 rounded-full transition-colors {state.bigCursor
			? 'bg-a11y-toggle-on'
			: 'bg-a11y-toggle-off'}"
	>
		<div
			class="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform {state.bigCursor
				? 'translate-x-4'
				: 'translate-x-0'}"
		></div>
	</div>
</button>
