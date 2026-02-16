import type { FeatureDefinition } from '../types.js';

const features: FeatureDefinition[] = [];

export function registerFeature(def: FeatureDefinition): void {
	features.push(def);
}

export function getFeatures(): readonly FeatureDefinition[] {
	return features;
}
