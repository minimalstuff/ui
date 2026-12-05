import { type RefObject, useLayoutEffect, useRef } from 'react';

/** @internal for an element that can leave an open dialog: if it holds focus when it unmounts, the dialog takes it. */
export function useKeepFocusInDialog<
	TElement extends HTMLElement,
>(): RefObject<TElement | null> {
	const elementRef = useRef<TElement>(null);

	useLayoutEffect(() => {
		const element = elementRef.current;
		return () => {
			if (element === null || document.activeElement !== element) return;
			element.closest<HTMLElement>('[role="dialog"]')?.focus();
		};
	}, []);

	return elementRef;
}
