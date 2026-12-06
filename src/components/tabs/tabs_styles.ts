import clsx from 'clsx';

import { BUTTON_COLOR_TOKENS } from '#components/shared/button_styles';
import { BUTTON_FOCUS_OUTLINE } from '#components/shared/focus_styles';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import type { ControlSize } from '#components/shared/sizes';
import {
	CONTROL_BG,
	SURFACE_BORDER,
	THIN_SCROLLBAR,
} from '#components/shared/surface_tokens';

export type TabsVariant = 'line' | 'segmented';

/** The taller of the tabs hook and the library-wide touch target wins; both unset, no minimum. */
const TAB_MIN_HEIGHT =
	'ms-min-h-[max(var(--ms-tabs-min-height,0px),var(--ms-control-min-height,0px))]';

export type TabsOrientation = 'horizontal' | 'vertical';

type OrientationTokens = {
	list: string;
	tab: string;
	indicator: string;
};

type VariantTokens = {
	activeTab: string;
	idleTab: string;
	idleHover: string;
	byOrientation: Record<TabsOrientation, OrientationTokens>;
};

const SEGMENTED_ORIENTATION_TOKENS: OrientationTokens = {
	list: 'ms-gap-1 ms-p-1 ms-bg-neutral-soft',
	tab: '',
	indicator: `ms-absolute ms-inset-0 ${CONTROL_BG} ms-border ms-border-border`,
};

const VARIANT_TOKENS: Record<TabsVariant, VariantTokens> = {
	line: {
		activeTab: 'ms-border-transparent ms-tabs-active-color',
		idleTab: 'ms-border-transparent ms-tabs-idle-color',
		idleHover: 'hover:ms-text-ink hover:ms-border-border-strong',
		byOrientation: {
			horizontal: {
				list: `ms-gap-1 ms-border-b ${SURFACE_BORDER}`,
				tab: '-ms-mb-[var(--ms-border-width)] ms-border-b-thick',
				indicator:
					'ms-absolute ms-inset-x-0 -ms-bottom-0.5 ms-h-0.5 ms-tabs-indicator-color',
			},
			vertical: {
				list: `ms-gap-1 ms-border-r ${SURFACE_BORDER}`,
				tab: 'ms-border-r-thick',
				indicator:
					'ms-absolute ms-inset-y-0 -ms-right-0.5 ms-w-0.5 ms-tabs-indicator-color',
			},
		},
	},
	segmented: {
		activeTab: 'ms-tabs-active-color',
		idleTab: 'ms-tabs-idle-color',
		idleHover: 'hover:ms-text-ink',
		byOrientation: {
			horizontal: SEGMENTED_ORIENTATION_TOKENS,
			vertical: SEGMENTED_ORIENTATION_TOKENS,
		},
	},
};

const TAB_SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-px-2 ms-py-1 ms-text-xs',
	sm: 'ms-px-3 ms-py-1.5 ms-text-sm',
	md: 'ms-px-4 ms-py-2.5 ms-text-sm',
	lg: 'ms-px-5 ms-py-3 ms-text-base',
};

export const TAB_ICON_SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-icon-size-3.5',
	sm: 'ms-icon-size-4',
	md: 'ms-icon-size-4',
	lg: 'ms-icon-size-5',
};

const INSET_FOCUS_OUTLINE_OFFSET =
	'focus-visible:ms-outline-offset-focus-width-inward';

const FOCUS_OUTLINE_BY_ORIENTATION: Record<TabsOrientation, string> = {
	horizontal: clsx(
		BUTTON_FOCUS_OUTLINE,
		BUTTON_COLOR_TOKENS.primary.focusOutline
	),
	vertical: clsx(
		'ms-outline-hidden focus-visible:ms-outline-focus-width',
		INSET_FOCUS_OUTLINE_OFFSET,
		BUTTON_COLOR_TOKENS.primary.focusOutline
	),
};

const HORIZONTAL_LIST_LAYOUT = 'ms-items-center';
const VERTICAL_LIST_LAYOUT = clsx(
	'ms-flex-col ms-items-stretch ms-min-h-0 ms-overflow-y-auto ms-overflow-x-hidden',
	THIN_SCROLLBAR
);
const VERTICAL_LIST_WIDTH = 'ms-w-48 ms-shrink-0';
const VERTICAL_TAB_LAYOUT =
	'ms-justify-start ms-text-left ms-whitespace-normal';
const HORIZONTAL_TAB_LAYOUT = 'ms-whitespace-nowrap';
const VERTICAL_ROOT_LAYOUT = 'ms-flex ms-min-h-0';
const VERTICAL_PANEL_LAYOUT = clsx(
	'ms-flex-1 ms-min-w-0 ms-min-h-0 ms-overflow-y-auto',
	THIN_SCROLLBAR
);
const VERTICAL_PANEL_GAP = 'ms-ml-6';
const HORIZONTAL_PANEL_GAP = 'ms-mt-4';

export function tabsRootClasses(
	orientation: TabsOrientation,
	className?: string
): string {
	return clsx(
		'ms-scheme ms-font-base ms-w-full',
		orientation === 'vertical' && VERTICAL_ROOT_LAYOUT,
		className
	);
}

type TabsPanelClassesParams = {
	orientation: TabsOrientation;
	unstyled: boolean;
	className?: string;
};

export function tabsPanelClasses(
	params: Readonly<TabsPanelClassesParams>
): string {
	const { orientation, unstyled, className } = params;
	const isVertical = orientation === 'vertical';

	return clsx(
		isVertical && VERTICAL_PANEL_LAYOUT,
		!unstyled && [
			isVertical ? VERTICAL_PANEL_GAP : HORIZONTAL_PANEL_GAP,
			FOCUS_OUTLINE_BY_ORIENTATION[orientation],
		],
		className
	);
}

type TabsListClassesParams = {
	variant: TabsVariant;
	orientation: TabsOrientation;
	radius: Radius | undefined;
	unstyled: boolean;
	isFullWidth: boolean;
	className?: string;
};

export function tabsListClasses(
	params: Readonly<TabsListClassesParams>
): string {
	const { variant, orientation, radius, unstyled, isFullWidth, className } =
		params;
	const isVertical = orientation === 'vertical';

	return clsx(
		'ms-flex',
		isVertical ? VERTICAL_LIST_LAYOUT : HORIZONTAL_LIST_LAYOUT,
		!isVertical && isFullWidth && 'ms-w-full',
		!unstyled && isVertical && VERTICAL_LIST_WIDTH,
		!unstyled && VARIANT_TOKENS[variant].byOrientation[orientation].list,
		!unstyled && variant === 'segmented' && getRadiusClass(radius, 'tag'),
		className
	);
}

type TabClassesParams = {
	variant: TabsVariant;
	orientation: TabsOrientation;
	size: ControlSize;
	radius: Radius | undefined;
	unstyled: boolean;
	isActive: boolean;
	isDisabled: boolean;
	isFullWidth: boolean;
	className?: string;
};

export function tabClasses(params: Readonly<TabClassesParams>): string {
	const {
		variant,
		orientation,
		size,
		radius,
		unstyled,
		isActive,
		isDisabled,
		isFullWidth,
		className,
	} = params;
	const isVertical = orientation === 'vertical';
	const tokens = VARIANT_TOKENS[variant];

	return clsx(
		'ms-relative ms-flex ms-items-center ms-gap-2',
		isVertical ? VERTICAL_TAB_LAYOUT : HORIZONTAL_TAB_LAYOUT,
		!isVertical && isFullWidth && 'ms-flex-1 ms-justify-center',
		isDisabled
			? 'ms-opacity-disabled ms-cursor-not-allowed'
			: 'ms-cursor-pointer',
		!unstyled && [
			'ms-font-medium ms-transition-colors ms-duration-normal',
			TAB_SIZE_CLASSES[size],
			TAB_MIN_HEIGHT,
			tokens.byOrientation[orientation].tab,
			isActive
				? tokens.activeTab
				: [tokens.idleTab, !isDisabled && tokens.idleHover],
			variant === 'segmented' && getRadiusClass(radius, 'tag'),
			FOCUS_OUTLINE_BY_ORIENTATION[orientation],
		],
		className
	);
}

type TabIndicatorClassesParams = {
	variant: TabsVariant;
	orientation: TabsOrientation;
	radius: Radius | undefined;
};

export function tabIndicatorClasses(
	params: Readonly<TabIndicatorClassesParams>
): string {
	const { variant, orientation, radius } = params;

	return clsx(
		'ms-tabs-indicator ms-pointer-events-none',
		VARIANT_TOKENS[variant].byOrientation[orientation].indicator,
		variant === 'segmented' && getRadiusClass(radius, 'tag')
	);
}
