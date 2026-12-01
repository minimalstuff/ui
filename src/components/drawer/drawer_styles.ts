import {
	DIALOG_BORDER_LEFT_WIDTH,
	DIALOG_BORDER_RIGHT_WIDTH,
} from '#components/shared/dialog_styles';
import { type Radius } from '#components/shared/radius';

export type DrawerSize = 'sm' | 'md' | 'lg';

export type DrawerSide = 'right' | 'left';

export const SIZE_CLASSES: Record<DrawerSize, string> = {
	sm: 'ms-drawer-width-sm',
	md: 'ms-drawer-width-md',
	lg: 'ms-drawer-width-lg',
};

export const SIDE_CLASSES: Record<DrawerSide, string> = {
	right: 'ms-right-0',
	left: 'ms-left-0',
};

/** Padding on the panel keeps its background under the system bars while the header and footer stay clear of them. */
export const SAFE_AREA_CLASSES: Record<DrawerSide, string> = {
	right:
		'ms-pt-[env(safe-area-inset-top)] ms-pb-[env(safe-area-inset-bottom)] ms-pr-[env(safe-area-inset-right)]',
	left: 'ms-pt-[env(safe-area-inset-top)] ms-pb-[env(safe-area-inset-bottom)] ms-pl-[env(safe-area-inset-left)]',
};

/** The border sits on the edge facing the page, like the radius. */
export const BORDER_CLASSES: Record<DrawerSide, string> = {
	right: DIALOG_BORDER_LEFT_WIDTH,
	left: DIALOG_BORDER_RIGHT_WIDTH,
};

/** Reduced motion keeps the panel in place so it only fades with its wrapper. */
export const OFFSCREEN_CLASSES: Record<DrawerSide, string> = {
	right: 'ms-drawer-offscreen-right',
	left: 'ms-drawer-offscreen-left',
};

/** Only the corners on the edge facing the page are rounded; the other edge sits flush against the viewport. `family` is the radius of an absent `radius` prop. */
export const INNER_EDGE_RADIUS_CLASSES: Record<
	DrawerSide,
	Record<Radius | 'family', string>
> = {
	right: {
		none: 'ms-rounded-l-none',
		sm: 'ms-rounded-l-sm',
		md: 'ms-rounded-l-md',
		lg: 'ms-rounded-l-lg',
		xl: 'ms-rounded-l-xl',
		full: 'ms-rounded-l-lg',
		family: 'ms-rounded-l-edge',
	},
	left: {
		none: 'ms-rounded-r-none',
		sm: 'ms-rounded-r-sm',
		md: 'ms-rounded-r-md',
		lg: 'ms-rounded-r-lg',
		xl: 'ms-rounded-r-xl',
		full: 'ms-rounded-r-lg',
		family: 'ms-rounded-r-edge',
	},
};
