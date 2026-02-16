<script lang="ts">
	import { getState, updateFeature } from '../state.svelte.js';
	import { setFeatureCSS, removeFeatureCSS } from '../injector.js';

	const state = getState();

	const STEP_MAP: Record<number, number> = {
		[-2]: 85,
		[-1]: 90,
		[0]: 100,
		[1]: 110,
		[2]: 120,
		[3]: 135,
		[4]: 150,
		[5]: 175
	};

	const MIN = -2;
	const MAX = 5;

	$effect(() => {
		const pct = STEP_MAP[state.textSize] ?? 100;
		if (pct === 100) {
			removeFeatureCSS('textSize');
		} else {
			setFeatureCSS('textSize', `html:not([data-a11y-widget]) { font-size: ${pct}% !important; }`);
		}
	});
</script>

<div class="rounded-a11y border border-a11y-border px-3 py-2.5">
	<div class="mb-2 flex flex-col gap-0.5">
		<span class="text-sm font-medium text-a11y-text">Text Size</span>
		<span class="text-xs text-a11y-muted">Increase or decrease text size</span>
	</div>
	<div role="group" aria-label="Text size" class="flex items-center gap-2">
		<button
			onclick={() => updateFeature('textSize', Math.max(MIN, state.textSize - 1))}
			disabled={state.textSize <= MIN}
			aria-label="Decrease text size"
			class="flex h-8 w-8 items-center justify-center rounded-lg border border-a11y-border text-sm font-medium text-a11y-text transition-colors hover:bg-a11y-hover disabled:opacity-40 disabled:hover:bg-transparent"
		>
			&minus;
		</button>
		<span class="min-w-[3rem] text-center text-sm font-medium text-a11y-text" aria-live="polite">
			{STEP_MAP[state.textSize] ?? 100}%
		</span>
		<button
			onclick={() => updateFeature('textSize', Math.min(MAX, state.textSize + 1))}
			disabled={state.textSize >= MAX}
			aria-label="Increase text size"
			class="flex h-8 w-8 items-center justify-center rounded-lg border border-a11y-border text-sm font-medium text-a11y-text transition-colors hover:bg-a11y-hover disabled:opacity-40 disabled:hover:bg-transparent"
		>
			+
		</button>
	</div>
</div>
