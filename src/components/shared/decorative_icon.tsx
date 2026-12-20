import clsx from 'clsx';

import type { IconValue } from '#components/shared/icon_value';
import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';

type DecorativeIconProps = {
	icon: IconValue;
	/** Size and layout classes of the owner, for example `ms-icon-size-4`. */
	className?: string | undefined;
	slot: UISlotName;
};

/**
 * Draws an icon the way every component does: an icon class becomes the
 * element itself, an element goes inside a box of the same size that its
 * `<svg>` fills. Either way the icon is decoration, the label names the control.
 */
export function DecorativeIcon({
	icon,
	className,
	slot,
}: Readonly<DecorativeIconProps>) {
	if (typeof icon === 'string') {
		return (
			<span
				className={clsx(icon, className)}
				aria-hidden="true"
				{...slotAttribute(slot)}
			/>
		);
	}

	return (
		<span
			className={clsx('ms-icon-element', className)}
			aria-hidden="true"
			{...slotAttribute(slot)}
		>
			{icon}
		</span>
	);
}
