import clsx from 'clsx';

import {
	CENTERED_CLOSED_CLASSES,
	CENTERED_HEIGHT_CLASSES,
	CENTERED_LAYOUT_CLASSES,
	CENTERED_TRANSITION_CLASSES,
	EXPANDED_CLASSES,
	HEIGHT_CLASSES,
	OFFSCREEN_CLASSES,
	PANEL_LAYOUT_CLASSES,
	TOP_RADIUS_CLASSES,
	TRANSITION_CLASSES,
	type BottomSheetHeight,
} from '#components/bottom_sheet/bottom_sheet_styles';
import {
	DIALOG_BG,
	DIALOG_BORDER_COLOR,
	DIALOG_BORDER_TOP_WIDTH,
	DIALOG_BORDER_WIDTH,
} from '#components/shared/dialog_styles';
import { getPanelRadiusClass, type Radius } from '#components/shared/radius';
import { THIN_SCROLLBAR_SCOPE } from '#components/shared/surface_tokens';

type PanelAppearance = Readonly<{
	height: BottomSheetHeight;
	radius: Radius | undefined;
	isExpanded: boolean;
	isVisible: boolean;
	unstyled: boolean;
}>;

const SURFACE_CLASSES = [
	'ms-scheme ms-font-base',
	DIALOG_BG,
	DIALOG_BORDER_COLOR,
	THIN_SCROLLBAR_SCOPE,
	'ms-shadow-dialog',
];

function getSheetClasses({
	height,
	radius,
	isExpanded,
	isVisible,
	unstyled,
}: PanelAppearance): string {
	return clsx(
		PANEL_LAYOUT_CLASSES,
		isExpanded ? EXPANDED_CLASSES : HEIGHT_CLASSES[height],
		!unstyled && [
			SURFACE_CLASSES,
			DIALOG_BORDER_TOP_WIDTH,
			isExpanded ? 'ms-rounded-t-none' : TOP_RADIUS_CLASSES[radius ?? 'family'],
			TRANSITION_CLASSES,
		],
		!isVisible && OFFSCREEN_CLASSES
	);
}

function getCenteredClasses({
	height,
	radius,
	isVisible,
	unstyled,
}: PanelAppearance): string {
	return clsx(
		CENTERED_LAYOUT_CLASSES,
		CENTERED_HEIGHT_CLASSES[height],
		!unstyled && [
			SURFACE_CLASSES,
			DIALOG_BORDER_WIDTH,
			getPanelRadiusClass(radius, 'dialog'),
			CENTERED_TRANSITION_CLASSES,
		],
		!isVisible && CENTERED_CLOSED_CLASSES
	);
}

/** @internal the classes of the panel, as a sheet or as the centered window of `wideLayout`. */
export function getBottomSheetPanelClasses({
	isCentered,
	...appearance
}: PanelAppearance & Readonly<{ isCentered: boolean }>): string {
	if (isCentered) return getCenteredClasses(appearance);
	return getSheetClasses(appearance);
}
