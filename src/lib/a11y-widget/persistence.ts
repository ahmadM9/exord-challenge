import type { FeatureState } from './types.js';

const STORAGE_KEY = 'a11y-widget-state';

export function loadState(): FeatureState | null {
	try {
		if (typeof window === 'undefined') return null;
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		return JSON.parse(raw) as FeatureState;
	} catch {
		return null;
	}
}

export function saveState(state: FeatureState): void {
	try {
		if (typeof window === 'undefined') return;
		localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
	} catch {
		// silently fail if storage is full or blocked
	}
}
