import {
	IconButtonBase,
	type IconButtonBaseProps,
} from '#components/icon_button/icon_button_base';
import {
	type IconButtonTooltip,
	type IconButtonTooltipOptions,
} from '#components/icon_button/icon_button_tooltip';
import { Tooltip } from '#components/tooltip/tooltip';

export type { IconButtonTooltip } from '#components/icon_button/icon_button_tooltip';

export type IconButtonProps = IconButtonBaseProps & {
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

export function IconButton(iconButtonProps: Readonly<IconButtonProps>) {
	const { tooltip, ...baseProps } = iconButtonProps;
	const tooltipOptions = resolveTooltipOptions(tooltip);
	const button = <IconButtonBase {...baseProps} />;

	if (!tooltipOptions) return button;

	const hasCustomContent = tooltipOptions.content !== undefined;
	return (
		<Tooltip
			content={
				hasCustomContent
					? tooltipOptions.content
					: iconButtonProps['aria-label']
			}
			position={tooltipOptions.position}
			describeChild={hasCustomContent ? undefined : false}
		>
			{button}
		</Tooltip>
	);
}
