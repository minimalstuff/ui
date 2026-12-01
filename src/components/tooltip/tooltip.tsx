import {
	TooltipBase,
	type TooltipProps,
} from '#components/tooltip/tooltip_base';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { TooltipProps } from '#components/tooltip/tooltip_base';
export type { TooltipDefaults } from '#components/tooltip/tooltip_defaults';
export type { TooltipPosition } from '#components/tooltip/tooltip_position';

/**
 * The trigger (`children`) must be focusable, otherwise the tooltip is
 * unreachable by keyboard. Shows on hover (never on touch) and on keyboard
 * (focus-visible) focus; Escape dismisses it.
 * `temporaryContent` is announced to screen readers through a polite status
 * region. `UIProvider` can set its position, radius and classes for every
 * tooltip below it.
 */
export function Tooltip(tooltipProps: Readonly<TooltipProps>) {
	const mergedProps = useComponentDefaults('Tooltip', tooltipProps);

	return <TooltipBase {...mergedProps} />;
}
