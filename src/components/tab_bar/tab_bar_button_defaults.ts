import { type Radius } from '#components/shared/radius';

/** The props of `TabBarButton` that `UIProvider` can set for every tab bar button below it. */
export type TabBarButtonDefaults = {
	/** Corners of the pill behind the icon. Absent, it reads the `pill` family (`--ms-radius-pill`). */
	radius?: Radius;
	/** Strips colours, pill, typography and the native button reset, keeping the column layout and the icon size. */
	unstyled?: boolean;
	/** Class on the item, merged after the library's classes (or alone when `unstyled`). */
	className?: string;
};
