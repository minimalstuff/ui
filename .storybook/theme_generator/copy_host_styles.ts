const EXCLUDED_STYLE_IDS = new Set(['ms-style-theme', 'theme-generator-sheet']);

/**
 * Copies the stylesheets of the host document (the library, the consumer
 * utilities, the generator's own) into a preview frame, leaving out the
 * toolbar's style theme: the frame wears the theme being edited instead.
 */
export function copyHostStyles(host: Document, frame: Document): void {
	const styles = host.querySelectorAll('link[rel="stylesheet"], style');
	for (const style of styles) {
		if (EXCLUDED_STYLE_IDS.has(style.id)) continue;
		frame.head.append(frame.importNode(style, true));
	}
}
