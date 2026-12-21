import clsx from 'clsx';

import type { AppBarStackBelow } from '#components/app_bar/app_bar_stack_below';

type AppBarSize = 'sm' | 'md';

const SIZE_CLASSES: Record<AppBarSize, string> = {
	sm: 'ms-min-h-8 ms-text-xs',
	md: 'ms-min-h-12 ms-py-2 ms-text-sm',
};

const GRID_CLASSES: Record<AppBarStackBelow, string> = {
	never: 'ms-grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]',
	md: 'ms-app-bar-stack-md',
	lg: 'ms-app-bar-stack-lg',
	xl: 'ms-app-bar-stack-xl',
};

const TITLE_CLASSES: Record<AppBarStackBelow, string> = {
	never: '',
	md: 'ms-app-bar-stack-title-md',
	lg: 'ms-app-bar-stack-title-lg',
	xl: 'ms-app-bar-stack-title-xl',
};

/** The size and the columns of the bar. */
export function getAppBarLayoutClasses(
	size: AppBarSize,
	stackBelow: AppBarStackBelow
): string {
	return clsx(SIZE_CLASSES[size], GRID_CLASSES[stackBelow]);
}

export function getAppBarTitleLayoutClasses(
	stackBelow: AppBarStackBelow
): string {
	return TITLE_CLASSES[stackBelow];
}
