import {
	IconButtonBase,
	type IconButtonBaseProps,
} from '#components/icon_button/icon_button_base';
import {
	type IconButtonTooltip,
	type IconButtonTooltipOptions,
} from '#components/icon_button/icon_button_tooltip';
import { type UISlotName } from '#components/shared/ui_slot';
import { TooltipBase } from '#components/tooltip/tooltip_base';

export type { IconButtonTooltip } from '#components/icon_button/icon_button_tooltip';

export type IconButtonProps = IconButtonBaseProps & {
	/** Wraps the button in a `Tooltip`: `true` shows `aria-label`, a position moves it, `{ position, content }` sets both. */
	tooltip?: IconButtonTooltip | undefined;
};

function resolveTooltipOptions(
	tooltip: IconButtonTooltip | undefined
): IconButtonTooltipOptions | undefined {
	if (!tooltip) return undefined;
	if (tooltip === true) return {};
	if (typeof tooltip === 'string') return { position: tooltip };
	return tooltip;
}

/**
 * @internal `IconButton` without the `UIProvider` defaults of its type, for the
 * icon buttons with a tooltip the library renders inside another component
 * (the chevron of `SplitButton`, `ThemeToggle`). Its tooltip ignores the
 * `Tooltip` defaults for the same reason. `slotName` names the part.
 */
export function IconButtonWithTooltip(
	iconButtonProps: Readonly<
		IconButtonProps & { slotName?: UISlotName | undefined }
	>
) {
	const { tooltip, ...baseProps } = iconButtonProps;
	const tooltipOptions = resolveTooltipOptions(tooltip);
	const button = <IconButtonBase {...baseProps} />;

	if (!tooltipOptions) return button;

	const hasCustomContent = tooltipOptions.content !== undefined;
	return (
		<TooltipBase
			content={
				hasCustomContent
					? tooltipOptions.content
					: iconButtonProps['aria-label']
			}
			position={tooltipOptions.position}
			describeChild={hasCustomContent ? undefined : false}
		>
			{button}
		</TooltipBase>
	);
}
