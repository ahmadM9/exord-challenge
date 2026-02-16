import type { Component } from 'svelte';

export type FeatureId =
	| 'textSize'
	| 'contrastMode'
	| 'dyslexiaFont'
	| 'highlightLinks'
	| 'pauseAnimations'
	| 'bigCursor'
	| 'contentSpacing'
	| 'readingGuide';

export type ContrastMode = 'none' | 'high' | 'dark' | 'inverted';

export interface FeatureState {
	textSize: number;
	contrastMode: ContrastMode;
	dyslexiaFont: boolean;
	highlightLinks: boolean;
	pauseAnimations: boolean;
	bigCursor: boolean;
	contentSpacing: boolean;
	readingGuide: boolean;
}

export interface FeatureDefinition {
	id: FeatureId;
	label: string;
	icon: Component;
	description: string;
	component: Component;
}
