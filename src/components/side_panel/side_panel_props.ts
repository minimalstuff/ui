import type { ReactNode, RefObject } from 'react';

import type { Radius } from '#components/shared/radius';
import type {
	SidePanelOverlayBelow,
	SidePanelSide,
	SidePanelSize,
} from '#components/side_panel/side_panel_styles';

export type SidePanelProps = {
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
	/** The edge of the page the panel is docked to. */
	side?: SidePanelSide;
	/** Fixed width: `sm` 360px, `md` 420px, `lg` 520px, never wider than its container. */
	size?: SidePanelSize;
	/** The width below which the panel covers the page (fixed, with a shadow, sliding in) instead of sitting in the layout flow: `xl` is 1280px, `lg` 1024px, `never` keeps it in the flow at every width. It has no backdrop, so below the breakpoint it hides part of the page: do not open it by default there. */
	overlayBelow?: SidePanelOverlayBelow;
	/** Moves focus into the panel when it opens: to `initialFocusRef`, else the heading. Leave it `false` (the default) when the panel opens by itself, on page load or a route change: focus then never moves. Read at the moment the panel opens. */
	focusOnOpen?: boolean;
	/** Where focus lands when the panel opens with `focusOnOpen`. */
	initialFocusRef?: RefObject<HTMLElement | null>;
	/** Where focus goes when the panel closes while it holds focus, when it is still in the document. Otherwise focus goes back to the element focused when the panel opened, then to `<main>`. Use it when the opener unmounts while the panel is open, such as a floating button. */
	returnFocusRef?: RefObject<HTMLElement | null>;
	/** Accessible name of the collapse button. */
	collapseLabel?: string;
	/** Applied to the corners on the edge facing the page only. Absent, it reads the `edge` family (`--ms-radius-edge`). */
	radius?: Radius;
	/** Applied to the scrollable body. */
	className?: string;
	/** Applied to the `<aside>`. It carries `data-state="open"` or `"closed"`, so `data-[state=closed]:` variants can style the exit. A `transform` on the open panel makes it the containing block of `position: fixed` descendants: keep it off the open state. */
	panelClassName?: string;
	/** Strips the library's visual styling (surface, border, shadow, radius, slide transition, header and body typography and padding), keeping the layout, `side`, `size`, `overlayBelow`, scrolling and behaviour. `radius` is ignored. */
	unstyled?: boolean;
};
