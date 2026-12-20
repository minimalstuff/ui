import clsx from 'clsx';
import { useRef, type ComponentPropsWithRef } from 'react';

import { slotAttribute } from '#components/shared/ui_slot';
import { type ToolbarDefaults } from '#components/toolbar/toolbar_defaults';
import type { ToolbarOrientation } from '#components/toolbar/toolbar_navigation';
import { useToolbarRovingFocus } from '#components/toolbar/use_toolbar_roving_focus';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { mergeRefs } from '#lib/merge_refs';

const LAYOUT_CLASSES: Record<ToolbarOrientation, string> = {
	horizontal: 'ms-flex ms-items-center ms-gap-1',
	vertical: 'ms-flex ms-flex-col ms-items-stretch ms-gap-1',
};

type ToolbarAccessibleName =
	| {
			/** Accessible name of the toolbar. Required unless `aria-labelledby` is set. */
			'aria-label': string;
			'aria-labelledby'?: undefined;
	  }
	| {
			/** Id of the element that names the toolbar. Required unless `aria-label` is set. */
			'aria-labelledby': string;
			'aria-label'?: undefined;
	  };

export type ToolbarProps = Omit<
	ComponentPropsWithRef<'div'>,
	'role' | 'aria-label' | 'aria-labelledby' | 'aria-orientation'
> & {} & ToolbarDefaults &
	ToolbarAccessibleName;

export type { ToolbarDefaults } from '#components/toolbar/toolbar_defaults';

/**
 * A group of related controls with a single tab stop (WAI-ARIA toolbar).
 * Tab enters the toolbar on the last focused item (the first enabled one
 * initially); the arrow keys of the orientation (Left/Right horizontally,
 * Up/Down vertically) move focus between items and wrap at the ends, Home and
 * End jump to the first and last item, and disabled items are skipped. Arrow
 * keys are left alone inside text fields. Requires `aria-label` or
 * `aria-labelledby`.
 */
export function Toolbar(toolbarProps: Readonly<ToolbarProps>) {
	const {
		orientation = 'horizontal',
		unstyled = false,
		className,
		ref,
		onFocus,
		onKeyDown,
		...rest
	} = useComponentDefaults<typeof toolbarProps>('Toolbar', toolbarProps);
	const toolbarRef = useRef<HTMLDivElement>(null);
	const { handleFocus, handleKeyDown } = useToolbarRovingFocus(
		toolbarRef,
		orientation
	);

	return (
		<div
			{...rest}
			ref={mergeRefs(toolbarRef, ref)}
			role="toolbar"
			{...slotAttribute('toolbar')}
			aria-orientation={orientation}
			className={clsx(
				!unstyled && ['ms-scheme ms-font-base', LAYOUT_CLASSES[orientation]],
				className
			)}
			onFocus={(event) => {
				handleFocus(event);
				onFocus?.(event);
			}}
			onKeyDown={(event) => {
				onKeyDown?.(event);
				if (event.defaultPrevented) return;
				handleKeyDown(event);
			}}
		/>
	);
}
