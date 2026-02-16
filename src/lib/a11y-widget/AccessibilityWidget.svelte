<script lang="ts">
	import { Accessibility } from 'lucide-svelte';
	import AccessibilityPanel from './AccessibilityPanel.svelte';
	import { initializeState } from './state.svelte.js';
	import './features/index.js';

	let { position = 'bottom-right' }: { position?: 'bottom-right' | 'bottom-left' } = $props();

	let open = $state(false);
	let panelEl: HTMLDivElement | undefined = $state();
	let buttonEl: HTMLButtonElement | undefined = $state();

	// Hydrate persisted state on mount
	$effect(() => {
		initializeState();
	});

	// Focus trap: keep focus inside panel while open
	$effect(() => {
		if (!open || !panelEl) return;

		const focusable = panelEl.querySelectorAll<HTMLElement>(
			'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
		);
		const first = focusable[0];
		const last = focusable[focusable.length - 1];

		first?.focus();

		function handleKeydown(e: KeyboardEvent) {
			if (e.key === 'Tab' && focusable.length > 0) {
				if (e.shiftKey && document.activeElement === first) {
					e.preventDefault();
					last?.focus();
				} else if (!e.shiftKey && document.activeElement === last) {
					e.preventDefault();
					first?.focus();
				}
			}
		}

		panelEl.addEventListener('keydown', handleKeydown);
		return () => panelEl?.removeEventListener('keydown', handleKeydown);
	});

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && open) {
			open = false;
			buttonEl?.focus();
		}
	}

	function close() {
		open = false;
		buttonEl?.focus();
	}

	const positionClasses = $derived(
		position === 'bottom-left' ? 'left-5 bottom-5' : 'right-5 bottom-5'
	);

	const panelPositionClasses = $derived(
		position === 'bottom-left'
			? 'left-0 translate-x-0'
			: 'right-0 translate-x-0'
	);

	const panelSlideFrom = $derived(
		position === 'bottom-left' ? '-translate-x-full' : 'translate-x-full'
	);
</script>

<svelte:window onkeydown={handleKeydown} />

<div data-a11y-widget>
	<!-- Floating action button -->
	<button
		bind:this={buttonEl}
		onclick={() => (open = !open)}
		class="fixed z-[2147483647] flex h-14 w-14 items-center justify-center rounded-full bg-a11y-primary text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-a11y-primary focus:ring-offset-2 {positionClasses}"
		aria-label={open ? 'Close accessibility settings' : 'Open accessibility settings'}
		aria-expanded={open}
	>
		<Accessibility size={24} />
	</button>

	<!-- Panel overlay -->
	{#if open}
		<!-- Backdrop -->
		<button
			class="fixed inset-0 z-[2147483646] bg-black/20 backdrop-blur-[1px]"
			onclick={close}
			aria-label="Close accessibility panel"
			tabindex="-1"
		></button>

		<!-- Slide-in panel -->
		<div
			bind:this={panelEl}
			class="fixed top-0 z-[2147483647] h-full transition-transform duration-300 ease-out {panelPositionClasses}"
		>
			<AccessibilityPanel onclose={close} />
		</div>
	{/if}
</div>
