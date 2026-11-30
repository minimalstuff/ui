import {
	IconButtonRoot,
	type IconButtonBaseProps,
} from '#components/icon_button/icon_button_root';

export type { IconButtonBaseProps } from '#components/icon_button/icon_button_root';

/** @internal the button of `IconButton` without its `tooltip` support, so it does not pull the tooltip positioning code. */
export function IconButtonBase(iconButtonProps: Readonly<IconButtonBaseProps>) {
	return <IconButtonRoot {...iconButtonProps} />;
}
