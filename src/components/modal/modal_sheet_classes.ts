import type { ModalSize } from '#components/modal/modal_size';
import { type Radius } from '#components/shared/radius';

type ModalWidthSize = 'sm' | 'md' | 'lg' | 'xl';

const MODAL_SIZE_CLASSES: Record<ModalWidthSize, string> = {
	sm: 'ms-modal-width ms-modal-max-width-sm',
	md: 'ms-modal-width ms-modal-max-width-md',
	lg: 'ms-modal-width ms-modal-max-width-lg',
	xl: 'ms-modal-width ms-modal-max-width-xl',
};

const MODAL_FULL_CLASSES = 'ms-w-full ms-h-full ms-max-w-none ms-max-h-full';

const MODAL_SHEET_SIZE_CLASSES: Record<ModalWidthSize, string> = {
	sm: 'ms-modal-sheet-size-sm',
	md: 'ms-modal-sheet-size-md',
	lg: 'ms-modal-sheet-size-lg',
	xl: 'ms-modal-sheet-size-xl',
};

export const MODAL_SHEET_RADIUS_CLASSES: Record<Radius | 'family', string> = {
	none: 'ms-modal-sheet-radius-none',
	sm: 'ms-modal-sheet-radius-sm',
	md: 'ms-modal-sheet-radius-md',
	lg: 'ms-modal-sheet-radius-lg',
	xl: 'ms-modal-sheet-radius-xl',
	full: 'ms-modal-sheet-radius-full',
	family: 'ms-modal-sheet-radius-dialog',
};

/**
 * Width and height classes of the panel. `full` fills the box the backdrop
 * leaves, ignoring the width hooks and the height of the other sizes.
 */
export function getModalSizeClasses(size: ModalSize, isSheet: boolean): string {
	if (size === 'full') return MODAL_FULL_CLASSES;
	return isSheet ? MODAL_SHEET_SIZE_CLASSES[size] : MODAL_SIZE_CLASSES[size];
}
