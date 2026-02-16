export function getBigCursorCSS(): string {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
		<path d="M8 4 L8 36 L16 28 L26 40 L32 36 L22 24 L34 24 Z"
			fill="black" stroke="white" stroke-width="2"/>
	</svg>`;
	const encoded = encodeURIComponent(svg);
	return `body *:not([data-a11y-widget]):not([data-a11y-widget] *) { cursor: url("data:image/svg+xml,${encoded}") 4 4, auto !important; }`;
}
