import { slotAttribute } from '#components/shared/ui_slot';

/**
 * @internal empty live regions rendered inside an open Modal, Drawer or
 * BottomSheet, so toasts are announced from within the `aria-modal` subtree.
 * The Toaster writes into them. Only their slot name is public.
 */
export const ToastAnnouncerSlot = () => (
	<>
		<div
			role="status"
			className="ms-sr-only"
			data-ms-toast-announcer="polite"
			{...slotAttribute('toaster-announcer')}
		/>
		<div
			role="alert"
			className="ms-sr-only"
			data-ms-toast-announcer="assertive"
			{...slotAttribute('toaster-announcer')}
		/>
	</>
);
