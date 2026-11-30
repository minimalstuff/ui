import { IconButtonBase } from '#components/icon_button/icon_button_base';
import { IconButtonRoot } from '#components/icon_button/icon_button_root';
import { type ButtonColor } from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';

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
		<IconButtonRoot
			icon="ms-i-mdi-close"
			aria-label={label}
			className="-ms-my-0.5 -ms-mr-1.5"
			variant="subtle"
			size="xs"
			color={color}
			radius={radius}
			radiusFamily="panel"
			onClick={onClick}
		/>
	);
}
