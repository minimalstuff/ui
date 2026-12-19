import { type UISlotName } from '#components/shared/ui_slot';

/** The component whose slots a dialog shell renders: its parts are named `<prefix>-<part>`. */
export type ModalSlotPrefix =
	| 'modal'
	| 'confirm-modal'
	| 'drawer'
	| 'bottom-sheet'
	| 'sidebar-overlay';

type ModalSlotPart =
	| 'backdrop'
	| 'panel'
	| 'header'
	| 'title'
	| 'close'
	| 'content'
	| 'footer';

/** The slot of a part of a dialog, or of its root without `part`. */
export function getModalSlotName(
	prefix: ModalSlotPrefix,
	part?: ModalSlotPart
): UISlotName {
	return part ? `${prefix}-${part}` : prefix;
}
