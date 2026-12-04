import clsx from 'clsx';

import { IconButtonBase } from '#components/icon_button/icon_button_base';
import { IconButtonRoot } from '#components/icon_button/icon_button_root';
import { type Radius } from '#components/shared/radius';

interface NoticeDismissButtonProps {
	label: string;
	radius: Radius | undefined;
	unstyled: boolean;
	className?: string;
	onClick: () => void;
}

/** @internal close button of a `Notice`, not part of the public API. */
export function NoticeDismissButton({
	label,
	radius,
	unstyled,
	className,
	onClick,
}: Readonly<NoticeDismissButtonProps>) {
	if (unstyled) {
		return (
			<IconButtonBase
				icon="ms-icon-close"
				aria-label={label}
				className={clsx('ms-min-h-6 ms-min-w-6', className)}
				slotName="notice-dismiss"
				unstyled
				onClick={onClick}
			/>
		);
	}

	return (
		<IconButtonRoot
			icon="ms-icon-close"
			aria-label={label}
			className={className}
			slotName="notice-dismiss"
			variant="ghost"
			size="xs"
			color="neutral"
			radius={radius}
			onClick={onClick}
		/>
	);
}
