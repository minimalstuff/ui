import type { ReactNode, RefObject } from 'react';

import type { PanelResizeControl } from '#components/shared/panel_resize/panel_resize_props';
import type { SidePanelDefaults } from '#components/side_panel/side_panel_defaults';

export type SidePanelProps = SidePanelDefaults &
	PanelResizeControl & {
		/** Whether the panel is shown. The owner keeps it: the panel unmounts after its exit. */
		isOpen: boolean;
		/** Called by the collapse button and by Escape pressed inside the panel. */
		onClose: () => void;
		/** Names the panel: it is the `<h2>` the `complementary` landmark is labelled by. */
		title: ReactNode;
		/** The scrolling body. */
		children: ReactNode;
		/** Pinned below the body, for example a note composer. */
		footer?: ReactNode;
		/** Header content between the title and the collapse button, for example a count of items to review. */
		actions?: ReactNode;
		/** Moves focus into the panel when it opens: to `initialFocusRef`, else the heading. Leave it `false` (the default) when the panel opens by itself, on page load or a route change: focus then never moves. Read at the moment the panel opens. */
		focusOnOpen?: boolean;
		/** Where focus lands when the panel opens with `focusOnOpen`. */
		initialFocusRef?: RefObject<HTMLElement | null>;
		/** Where focus goes when the panel closes while it holds focus, when it is still in the document. Otherwise focus goes back to the element focused when the panel opened, then to `<main>`. Use it when the opener unmounts while the panel is open, such as a floating button. */
		returnFocusRef?: RefObject<HTMLElement | null>;
		/** Accessible name of the collapse button. */
		collapseLabel?: string;
	};
