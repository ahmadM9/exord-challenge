// Feature registration barrel.
// Import order determines panel display order.

import {
	ALargeSmall,
	Link,
	Space,
	Pause,
	MousePointer,
	BookOpen,
	Contrast,
	BookOpenCheck
} from 'lucide-svelte';
import { registerFeature } from './registry.js';
import TextSize from './TextSize.svelte';
import HighlightLinks from './HighlightLinks.svelte';
import ContentSpacing from './ContentSpacing.svelte';
import PauseAnimations from './PauseAnimations.svelte';
import BigCursor from './BigCursor.svelte';
import DyslexiaFont from './DyslexiaFont.svelte';
import ContrastMode from './ContrastMode.svelte';
import ReadingGuide from './ReadingGuide.svelte';

registerFeature({
	id: 'textSize',
	label: 'Text Size',
	icon: ALargeSmall,
	description: 'Increase or decrease text size',
	component: TextSize
});

registerFeature({
	id: 'highlightLinks',
	label: 'Highlight Links',
	icon: Link,
	description: 'Make links more visible',
	component: HighlightLinks
});

registerFeature({
	id: 'contentSpacing',
	label: 'Content Spacing',
	icon: Space,
	description: 'Increase line, letter, and word spacing',
	component: ContentSpacing
});

registerFeature({
	id: 'pauseAnimations',
	label: 'Pause Animations',
	icon: Pause,
	description: 'Stop all animations and media playback',
	component: PauseAnimations
});

registerFeature({
	id: 'bigCursor',
	label: 'Big Cursor',
	icon: MousePointer,
	description: 'Use a larger mouse pointer',
	component: BigCursor
});

registerFeature({
	id: 'dyslexiaFont',
	label: 'Dyslexia Font',
	icon: BookOpen,
	description: 'Switch to a dyslexia-friendly typeface',
	component: DyslexiaFont
});

registerFeature({
	id: 'contrastMode',
	label: 'Contrast Mode',
	icon: Contrast,
	description: 'Adjust page contrast and colors',
	component: ContrastMode
});

registerFeature({
	id: 'readingGuide',
	label: 'Reading Guide',
	icon: BookOpenCheck,
	description: 'Highlight the line you are reading',
	component: ReadingGuide
});

export { getFeatures } from './registry.js';
