import { type RefObject, useEffect, useState } from 'react';

/** The laid out width of the element while `isMeasuring`, following its changes. */
export function useRenderedWidth(
	elementRef: RefObject<HTMLElement | null>,
	isMeasuring: boolean
): number {
	const [renderedWidth, setRenderedWidth] = useState(0);

	useEffect(() => {
		const element = elementRef.current;
		if (!element || !isMeasuring) return;
		const observer = new ResizeObserver(() =>
			setRenderedWidth(element.offsetWidth)
		);
		observer.observe(element, { box: 'border-box' });
		return () => observer.disconnect();
	}, [elementRef, isMeasuring]);

	return renderedWidth;
}
