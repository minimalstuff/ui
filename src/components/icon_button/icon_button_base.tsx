import {
	IconButtonRoot,
	type IconButtonBaseProps,
} from '#components/icon_button/icon_button_root';
import { type UISlotName } from '#components/shared/ui_slot';

export type { IconButtonBaseProps } from '#components/icon_button/icon_button_root';

/**
 * @internal the button of `IconButton` without its `tooltip` support, so it does not pull the tooltip positioning code,
 * and without the `UIProvider` defaults of its type, so it can be a part of another component. `slotName` names that part.
 */
export function IconButtonBase(
	iconButtonProps: Readonly<
		IconButtonBaseProps & { slotName?: UISlotName | undefined }
	>
) {
	return <IconButtonRoot {...iconButtonProps} />;
}
