const styleMap = new Map<string, string>();

export function setFeatureCSS(featureId: string, css: string): void {
	styleMap.set(featureId, css);
	flush();
}

export function removeFeatureCSS(featureId: string): void {
	styleMap.delete(featureId);
	flush();
}

function flush(): void {
	if (typeof document === 'undefined') return;
	let el = document.getElementById('a11y-widget-styles') as HTMLStyleElement | null;
	if (!el) {
		el = document.createElement('style');
		el.id = 'a11y-widget-styles';
		document.head.appendChild(el);
	}
	el.textContent = [...styleMap.values()].join('\n');
}
