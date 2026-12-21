import { type ReactNode, type RefObject } from 'react';

import { type DrawerDefaults } from '#components/drawer/drawer_defaults';
import { DrawerDialog } from '#components/drawer/drawer_dialog';
import { SIZE_CLASSES } from '#components/drawer/drawer_styles';
import type { PanelResizeControl } from '#components/shared/panel_resize/panel_resize_props';
import { useExitMount } from '#components/shared/use_exit_mount';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { DrawerSide, DrawerSize } from '#components/drawer/drawer_styles';
export type { DrawerDefaults } from '#components/drawer/drawer_defaults';

export interface DrawerProps extends DrawerDefaults, PanelResizeControl {
	/** Whether the drawer is open. Closing keeps it mounted until the exit has finished. */
	isOpen: boolean;
	/** Called when Escape, a click on the backdrop or the close button asks to close. The owner sets `isOpen` to `false`. */
	onClose: () => void;
	/** Names the dialog. */
	title: ReactNode;
	/** Body of the drawer, which scrolls under the header and above the footer. */
	children: ReactNode;
	/** Pinned below the body; a `ModalFooter` inside `children` renders in the same place. */
	footer?: ReactNode;
	/** `false` hides the close button and blocks Escape and backdrop dismissal. */
	dismissible?: boolean;
	/** Accessible name of the close button. Absent, it reads the `close` label of `UIProvider`. */
	closeLabel?: string;
	/** Called once per close, when the exit has finished and the panel is unmounted. Not called when the drawer reopens during the exit, nor on an initial render with `isOpen={false}`. */
	onExited?: () => void;
	/** Wins over the first-tabbable rule for where focus lands on open; may point at an element in the body or in the footer. */
	initialFocusRef?: RefObject<HTMLElement | null>;
	/** Where focus goes when the dialog closes, when it holds a connected element; wins over the element focused when the dialog opened. Use it when the opener may be gone by then (a deleted row, an emptied list). Must be focusable: give a heading or container `tabIndex={-1}`. Read when the dialog closes, so it may point at an element rendered after it opened. Focus already moved elsewhere in the page by then stays there. */
	returnFocusRef?: RefObject<HTMLElement | null>;
}

/** A modal side panel with the same focus handling, stacking and footer slot as `Modal`. */
export function Drawer(drawerProps: Readonly<DrawerProps>) {
	const {
		isOpen,
		onClose,
		size = 'md',
		side = 'right',
		dismissible = true,
		onExited,
		...dialogProps
	} = useComponentDefaults('Drawer', drawerProps);
	const { isMounted, completeExit } = useExitMount(isOpen, onExited);

	if (!isMounted) return null;

	return (
		<DrawerDialog
			{...dialogProps}
			slotPrefix="drawer"
			sizeClassName={SIZE_CLASSES[size]}
			isEnded={!isOpen}
			onExitComplete={completeExit}
			onDismiss={onClose}
			side={side}
			dismissible={dismissible}
		/>
	);
}
