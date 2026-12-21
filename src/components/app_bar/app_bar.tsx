import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { type AppBarDefaults } from '#components/app_bar/app_bar_defaults';
import {
	getAppBarLayoutClasses,
	getAppBarTitleLayoutClasses,
} from '#components/app_bar/app_bar_layout';
import { OVERLAY_BG, SURFACE_BORDER } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

const BAR_CLASSES = clsx(
	'ms-scheme ms-font-base ms-grid ms-items-center ms-gap-3 ms-border-b',
	'ms-pl-[max(calc(var(--ms-spacing)_*_3),env(safe-area-inset-left))] ms-pr-[max(calc(var(--ms-spacing)_*_3),env(safe-area-inset-right))]',
	'ms-text-ink-muted',
	OVERLAY_BG,
	SURFACE_BORDER
);

function hasContent(node: ReactNode): boolean {
	return (
		node !== undefined &&
		node !== null &&
		typeof node !== 'boolean' &&
		node !== ''
	);
}

export type AppBarProps = Omit<ComponentPropsWithRef<'header'>, 'title'> & {
	/** Content on the left: a link, a back button... */
	start?: ReactNode;
	/** Content in the centre, usually the name of the page. */
	title?: ReactNode;
	/** Content on the right: a menu, a theme toggle... */
	end?: ReactNode;
} & AppBarDefaults;

export type { AppBarDefaults } from '#components/app_bar/app_bar_defaults';

/**
 * A thin application bar with a `start` slot on the left, a centered `title`
 * and an `end` slot on the right. It is a plain `<header>` (the `banner`
 * landmark when it is not nested in another sectioning element), not a
 * WAI-ARIA toolbar: put your own links and buttons in the slots, or use
 * `Toolbar` for a group of controls with arrow-key navigation. Its minimum
 * height grows with enlarged text and its horizontal padding honours the
 * device safe area.
 */
export function AppBar(appBarProps: Readonly<AppBarProps>) {
	const {
		start,
		title,
		end,
		size = 'sm',
		stackBelow = 'never',
		startClassName,
		titleClassName,
		endClassName,
		unstyled = false,
		className,
		...rest
	} = useComponentDefaults<typeof appBarProps>('AppBar', appBarProps);

	const layoutStackBelow =
		hasContent(start) || hasContent(end) ? stackBelow : 'never';

	return (
		<header
			{...rest}
			className={clsx(
				!unstyled && [
					BAR_CLASSES,
					getAppBarLayoutClasses(size, layoutStackBelow),
				],
				className
			)}
			{...slotAttribute('app-bar')}
		>
			<div
				className={clsx(
					'ms-flex ms-min-w-0 ms-items-center ms-justify-start',
					startClassName
				)}
				{...slotAttribute('app-bar-start')}
			>
				{start}
			</div>
			<div
				className={clsx(
					'ms-min-w-0 ms-truncate ms-text-center',
					!unstyled && getAppBarTitleLayoutClasses(layoutStackBelow),
					titleClassName
				)}
				{...slotAttribute('app-bar-title')}
			>
				{title}
			</div>
			<div
				className={clsx(
					'ms-flex ms-min-w-0 ms-items-center ms-justify-end',
					endClassName
				)}
				{...slotAttribute('app-bar-end')}
			>
				{end}
			</div>
		</header>
	);
}
