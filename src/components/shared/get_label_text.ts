import { Children, isValidElement, type ReactNode } from 'react';

/** The text a label shows, found through its elements; an empty string when it holds none. */
export function getLabelText(label: ReactNode): string {
	return Children.toArray(label)
		.map((child) => {
			if (typeof child === 'string' || typeof child === 'number') {
				return String(child);
			}
			if (isValidElement<{ children?: ReactNode }>(child)) {
				return getLabelText(child.props.children);
			}
			return '';
		})
		.join('');
}
