import { useLayoutEffect, useState } from 'react';

/** The layout width of an element in px (transforms ignored), kept up to date as its content changes; 0 until it is measured. Give the returned `ref` to the element. */
export function useElementWidth() {
	const [element, ref] = useState<HTMLElement | null>(null);
	const [width, setWidth] = useState(0);

	useLayoutEffect(() => {
		if (!element) return;
		const measure = () => setWidth(element.offsetWidth);
		measure();
		if (typeof ResizeObserver === 'undefined') return;
		const observer = new ResizeObserver(measure);
		observer.observe(element);
		return () => observer.disconnect();
	}, [element]);

	return { ref, width };
}
