<script lang="ts">
	import { getState, updateFeature } from '../state.svelte.js';

	const state = getState();

	const GUIDE_ID = 'a11y-reading-guide';

	function onMouseMove(e: MouseEvent): void {
		const el = document.getElementById(GUIDE_ID);
		if (el) el.style.top = `${e.clientY - 20}px`;
	}

	$effect(() => {
		if (state.readingGuide) {
			if (!document.getElementById(GUIDE_ID)) {
				const guideEl = document.createElement('div');
				guideEl.id = GUIDE_ID;
				guideEl.setAttribute('data-a11y-widget', '');
				guideEl.style.cssText = `
					position: fixed;
					left: 0;
					width: 100%;
					height: 40px;
					background: rgba(255, 255, 0, 0.15);
					border-top: 2px solid rgba(255, 200, 0, 0.4);
					border-bottom: 2px solid rgba(255, 200, 0, 0.4);
					pointer-events: none;
					z-index: 2147483646;
					transition: top 0.05s linear;
					top: -40px;
				`;
				document.body.appendChild(guideEl);
			}
			document.removeEventListener('mousemove', onMouseMove);
			document.addEventListener('mousemove', onMouseMove);
		} else {
			const el = document.getElementById(GUIDE_ID);
			if (el) el.remove();
			document.removeEventListener('mousemove', onMouseMove);
		}
	});
</script>

<button
	role="switch"
	aria-checked={state.readingGuide}
	class="flex w-full items-center justify-between rounded-a11y border border-a11y-border px-3 py-2.5 text-left transition-colors hover:bg-a11y-hover"
	onclick={() => updateFeature('readingGuide', !state.readingGuide)}
>
	<div class="flex flex-col gap-0.5">
		<span class="text-sm font-medium text-a11y-text">Reading Guide</span>
		<span class="text-xs text-a11y-muted">Highlight the line you are reading</span>
	</div>
	<div
		class="relative h-5 w-9 shrink-0 rounded-full transition-colors {state.readingGuide
			? 'bg-a11y-toggle-on'
			: 'bg-a11y-toggle-off'}"
	>
		<div
			class="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform {state.readingGuide
				? 'translate-x-4'
				: 'translate-x-0'}"
		></div>
	</div>
</button>
