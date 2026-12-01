import clsx from 'clsx';

import { IconButtonBase } from '#components/icon_button/icon_button_base';
import { IconButtonRoot } from '#components/icon_button/icon_button_root';
import { type ButtonColor } from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';
import { type UISlotName } from '#components/shared/ui_slot';

interface AlertDismissButtonProps {
	label: string;
	color: ButtonColor;
	radius: Radius | undefined;
	unstyled: boolean;
	className?: string;
	/** The slot of the button, named by the component it is a part of. */
	slotName?: UISlotName;
	onClick: () => void;
}

/** @internal close button of an `Alert`, not part of the public API. */
export function AlertDismissButton({
	label,
	color,
	radius,
	unstyled,
	className,
	slotName,
	onClick,
}: Readonly<AlertDismissButtonProps>) {
	if (unstyled) {
		return (
			<IconButtonBase
				icon="ms-icon-close"
				aria-label={label}
				className={clsx('ms-min-h-6 ms-min-w-6', className)}
				slotName={slotName}
				unstyled
				onClick={onClick}
			/>
		);
	}

	return (
		<IconButtonRoot
			icon="ms-icon-close"
			aria-label={label}
			className={clsx('-ms-my-0.5 -ms-mr-1.5', className)}
			slotName={slotName}
			variant="subtle"
			size="xs"
			color={color}
			radius={radius}
			radiusFamily="panel"
			onClick={onClick}
		/>
	);
}
