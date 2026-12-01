import {
	IconButtonWithTooltip,
	type IconButtonProps,
} from '#components/icon_button/icon_button_with_tooltip';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type {
	IconButtonProps,
	IconButtonTooltip,
} from '#components/icon_button/icon_button_with_tooltip';
export type { IconButtonDefaults } from '#components/icon_button/icon_button_defaults';

/**
 * A button holding only an icon. `UIProvider` can set its look and layout for
 * every icon button below it (`components={{ IconButton: { size: 'sm' } }}`);
 * an instance prop wins. The icon buttons the library renders inside another
 * component (the close button of a `Modal`) are not reached by those defaults.
 */
export function IconButton(iconButtonProps: Readonly<IconButtonProps>) {
	const mergedProps = useComponentDefaults('IconButton', iconButtonProps);

	return <IconButtonWithTooltip {...mergedProps} />;
}
