import { type ButtonColor } from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';

export type ConfirmModalColor = Extract<
	ButtonColor,
	'primary' | 'danger' | 'success' | 'info'
>;

/**
 * The props of `ConfirmModal` that `UIProvider` can set for every
 * confirmation, `ConfirmModal.call` included. They are neither the `Modal`
 * defaults nor the `Button` ones: its two buttons are parts of the dialog,
 * styled by `confirmButtonClassName` and `cancelButtonClassName`.
 */
export type ConfirmModalDefaults = {
	/** Colour of the confirm button and of the title mark. */
	confirmColor?: ConfirmModalColor;
	/** Corner radius. Absent, it reads the `dialog` family (`--ms-radius-dialog`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Class on the content area, between the header and the footer. */
	className?: string;
	/** Applied to the `role=alertdialog` element. */
	panelClassName?: string;
	/** Applied to the backdrop element, which carries the click-to-dismiss. */
	backdropClassName?: string;
	/** Class on the title row, which holds the title and the close button. */
	headerClassName?: string;
	/** Class on the footer that holds the two buttons. */
	footerClassName?: string;
	/** Class on the close button. */
	closeButtonClassName?: string;
	/** Class on the confirm button. */
	confirmButtonClassName?: string;
	/** Class on the cancel button. */
	cancelButtonClassName?: string;
};
