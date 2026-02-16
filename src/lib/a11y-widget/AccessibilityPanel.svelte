<script lang="ts">
	import { X, RotateCcw } from 'lucide-svelte';
	import { getFeatures } from './features/index.js';
	import { resetAll } from './state.svelte.js';

	let { onclose }: { onclose: () => void } = $props();

	const features = getFeatures();
</script>

<div
	class="flex h-full w-80 flex-col border-l border-a11y-border bg-a11y-surface shadow-xl"
	role="dialog"
	aria-label="Accessibility Settings"
>
	<!-- Header -->
	<div class="flex items-center justify-between border-b border-a11y-border px-4 py-3">
		<h2 class="text-base font-semibold text-a11y-text">Accessibility</h2>
		<div class="flex items-center gap-1">
			<button
				onclick={() => resetAll()}
				class="rounded-lg p-1.5 text-a11y-muted transition-colors hover:bg-a11y-hover hover:text-a11y-text"
				aria-label="Reset all settings"
				title="Reset all"
			>
				<RotateCcw size={16} />
			</button>
			<button
				onclick={onclose}
				class="rounded-lg p-1.5 text-a11y-muted transition-colors hover:bg-a11y-hover hover:text-a11y-text"
				aria-label="Close accessibility panel"
			>
				<X size={16} />
			</button>
		</div>
	</div>

	<!-- Feature list -->
	<div class="flex-1 overflow-y-auto p-4">
		<div class="flex flex-col gap-3">
			{#each features as feature (feature.id)}
				<feature.component />
			{/each}
		</div>
	</div>
</div>
