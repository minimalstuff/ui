import { type RefObject, useEffect } from 'react';

const KEYBOARD_INSET_PROPERTY = '--ms-keyboard-inset';

function measureKeyboardInset(visualViewport: VisualViewport): number {
	const inset =
		window.innerHeight - visualViewport.height - visualViewport.offsetTop;
	return Math.max(0, Math.round(inset));
}

/**
 * @internal writes the height the virtual keyboard covers to the panel as
 * `--ms-keyboard-inset` (no React state), following `window.visualViewport`
 * while the sheet is open, so the panel can sit above the keyboard. Under pinch
 * zoom (`scale > 1`) the visual viewport shrinks without a keyboard, so the
 * last written inset is kept. Does nothing once the dialog has ended or where `visualViewport` is missing.
 */
export function useKeyboardInset(
	dialogRef: RefObject<HTMLDivElement | null>,
	isEnded: boolean
): void {
	useEffect(() => {
		const dialog = dialogRef.current;
		const visualViewport = window.visualViewport;
		if (isEnded || dialog === null || !visualViewport) return;

		const updateInset = () => {
			if (visualViewport.scale > 1) return;
			dialog.style.setProperty(
				KEYBOARD_INSET_PROPERTY,
				`${measureKeyboardInset(visualViewport)}px`
			);
		};
		updateInset();
		visualViewport.addEventListener('resize', updateInset);
		visualViewport.addEventListener('scroll', updateInset);
		return () => {
			visualViewport.removeEventListener('resize', updateInset);
			visualViewport.removeEventListener('scroll', updateInset);
		};
	}, [dialogRef, isEnded]);
}
