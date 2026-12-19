import { type FocusEvent, type RefObject, useRef } from 'react';

type ColumnFocusMemory = {
	/** `true` while the column holds focus, or held it when CSS hid it. */
	hasFocusRef: RefObject<boolean>;
	onFocus: () => void;
	onBlur: (event: FocusEvent<HTMLElement>) => void;
};

/**
 * Remembers that the column has focus: when the screen narrows, CSS hides it
 * and the browser drops that focus before React hears of the breakpoint.
 */
export function useColumnFocusMemory(): ColumnFocusMemory {
	const hasFocusRef = useRef(false);
	const onFocus = () => {
		hasFocusRef.current = true;
	};
	const onBlur = (event: FocusEvent<HTMLElement>) => {
		// An element that is no longer rendered was not left on purpose.
		if (event.target.getClientRects().length > 0) hasFocusRef.current = false;
	};

	return { hasFocusRef, onFocus, onBlur };
}
