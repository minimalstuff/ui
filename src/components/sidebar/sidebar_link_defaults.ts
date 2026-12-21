import { type Radius } from '#components/shared/radius';

/** The props of `SidebarLink` that `UIProvider` can set for every sidebar link below it. */
export type SidebarLinkDefaults = {
	/** Corners of the highlight, of the pill on a rail. Absent, it reads the `control` family, `pill` on a rail. */
	radius?: Radius;
	/** Strips colours, highlight and typography, keeping the layout and the icon size. */
	unstyled?: boolean;
	/** Class on the link. */
	className?: string;
};
