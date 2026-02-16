import type { FeatureState } from './types.js';
import { loadState, saveState } from './persistence.js';

const DEFAULT_STATE: FeatureState = {
	textSize: 0,
	contrastMode: 'none',
	dyslexiaFont: false,
	highlightLinks: false,
	pauseAnimations: false,
	bigCursor: false,
	contentSpacing: false,
	readingGuide: false
};

let featureState: FeatureState = $state({ ...DEFAULT_STATE });

export function initializeState(): void {
	const saved = loadState();
	if (saved) {
		Object.assign(featureState, saved);
	}
}

export function getState(): FeatureState {
	return featureState;
}

export function updateFeature<K extends keyof FeatureState>(
	key: K,
	value: FeatureState[K]
): void {
	featureState[key] = value;
	saveState(featureState);
}

export function resetAll(): void {
	Object.assign(featureState, DEFAULT_STATE);
	saveState(featureState);
}
