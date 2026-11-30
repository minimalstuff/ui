import clsx from 'clsx';

import { ACTIVE_ITEM_FOCUS_OUTLINE } from '#components/shared/focus_styles';
import { RADIUS_CLASSES, type Radius } from '#components/shared/radius';

type MenuItemVariant = 'default' | 'danger';

export type MenuItemHoverClasses = Readonly<Record<MenuItemVariant, string>>;

const LAYOUT_CLASSES =
	'ms-flex ms-w-full ms-cursor-pointer ms-items-center ms-whitespace-nowrap ms-text-left';

const VISUAL_CLASSES =
	'ms-gap-2 ms-px-3 ms-py-2 ms-text-sm ms-transition-colors';

const VARIANT_CLASSES: Readonly<Record<MenuItemVariant, string>> = {
	default: 'ms-text-ink focus-visible:ms-bg-item-active',
	danger: 'ms-text-danger-ink focus-visible:ms-bg-danger-soft',
};

type MenuItemClassesOptions = Readonly<{
	hoverClasses: MenuItemHoverClasses;
	stateClasses: readonly string[];
	danger: boolean;
	unstyled: boolean;
	radius?: Radius;
	className?: string;
}>;

/**
 * Each element type guards its hover state differently, so it supplies the
 * hover literals per variant plus its own state classes (disabled, etc.).
 * `unstyled` keeps the layout and the state classes, and drops everything
 * else, including the focus outline: the browser's native focus ring applies.
 */
export function menuItemClasses({
	hoverClasses,
	stateClasses,
	danger,
	unstyled,
	radius,
	className,
}: MenuItemClassesOptions): string {
	const variant: MenuItemVariant = danger ? 'danger' : 'default';

	return clsx(
		LAYOUT_CLASSES,
		!unstyled && [
			ACTIVE_ITEM_FOCUS_OUTLINE,
			VISUAL_CLASSES,
			VARIANT_CLASSES[variant],
			hoverClasses[variant],
			radius && RADIUS_CLASSES[radius],
		],
		stateClasses,
		className
	);
}
