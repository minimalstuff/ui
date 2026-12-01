import { type ToolbarOrientation } from '#components/toolbar/toolbar_navigation';

/** The props of `Toolbar` that `UIProvider` can set for every toolbar below it. */
export type ToolbarDefaults = {
	orientation?: ToolbarOrientation;
	unstyled?: boolean;
	className?: string;
};
