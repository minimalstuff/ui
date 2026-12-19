import { type MouseEvent } from 'react';

/** `true` for a click that follows a link in this tab: a modified click opens another one. */
export function isLinkClick(event: MouseEvent<HTMLElement>): boolean {
	if (event.ctrlKey || event.metaKey || event.shiftKey) return false;
	return (
		event.target instanceof Element && event.target.closest('a[href]') !== null
	);
}
