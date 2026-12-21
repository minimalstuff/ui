import type { MouseEvent } from 'react';

function navigateTo(path: string): void {
	window.history.pushState(null, '', path);
	window.dispatchEvent(new Event('ms-site-navigate'));
}

/** Follows a link in the app, and leaves a modified click to the browser. */
export function handleInternalLinkClick(
	event: MouseEvent<HTMLAnchorElement>
): void {
	const isPlainClick =
		event.button === 0 &&
		!event.metaKey &&
		!event.ctrlKey &&
		!event.shiftKey &&
		!event.altKey;
	if (!isPlainClick) return;
	event.preventDefault();
	navigateTo(event.currentTarget.pathname + event.currentTarget.hash);
}
