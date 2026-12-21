import { type Radius } from '#components/shared/radius';

/** The props of `NavRailLink` that `UIProvider` can set for every rail link below it. */
export type NavRailLinkDefaults = {
	/** Corners of the pill behind the icon. Absent, it reads the `pill` family (`--ms-radius-pill`). */
	radius?: Radius;
	/** Strips colours, pill and typography, keeping the column layout and the icon size. */
	unstyled?: boolean;
	/** Class on the item, merged after the library's classes (or alone when `unstyled`). */
	className?: string;
};
