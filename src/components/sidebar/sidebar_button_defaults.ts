import { type Radius } from '#components/shared/radius';

/** The props of `SidebarButton` that `UIProvider` can set for every sidebar button below it. */
export type SidebarButtonDefaults = {
	/** Corners of the highlight, of the pill on a rail. Absent, it reads the `control` family, `pill` on a rail. */
	radius?: Radius;
	/** Strips colours, highlight and typography, keeping the layout and the icon size. */
	unstyled?: boolean;
	/** Class on the button. */
	className?: string;
};
