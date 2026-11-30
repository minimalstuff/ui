import clsx from 'clsx';

import { IconButtonBase } from '#components/icon_button/icon_button_base';
import { type ButtonColor } from '#components/shared/button_styles';
import { getPanelFollowerClass, type Radius } from '#components/shared/radius';

interface AlertDismissButtonProps {
	label: string;
	color: ButtonColor;
	radius: Radius | undefined;
	unstyled: boolean;
	onClick: () => void;
}

/** @internal close button of an `Alert`, not part of the public API. */
export function AlertDismissButton({
	label,
	color,
	radius,
	unstyled,
	onClick,
}: Readonly<AlertDismissButtonProps>) {
	if (unstyled) {
		return (
			<IconButtonBase
				icon="ms-i-mdi-close"
				aria-label={label}
				className="ms-min-h-6 ms-min-w-6"
				unstyled
				onClick={onClick}
			/>
		);
	}

	return (
		<IconButtonBase
			icon="ms-i-mdi-close"
			aria-label={label}
			className={clsx('-ms-my-0.5 -ms-mr-1.5', getPanelFollowerClass(radius))}
			variant="subtle"
			size="xs"
			color={color}
			radius={radius}
			onClick={onClick}
		/>
	);
}
