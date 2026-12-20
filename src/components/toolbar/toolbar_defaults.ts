import { type ToolbarOrientation } from '#components/toolbar/toolbar_navigation';

/** The props of `Toolbar` that `UIProvider` can set for every toolbar below it. */
export type ToolbarDefaults = {
	/** Layout direction. It also decides which arrow keys move focus: Left and Right when horizontal, Up and Down when vertical. */
	orientation?: ToolbarOrientation;
	/** Strips the library's layout classes. */
	unstyled?: boolean;
	/** Class on the toolbar. */
	className?: string;
};
