import clsx from 'clsx';

import {
	ALERT_DEFAULT_ICONS,
	ALERT_ICON_COLOR_CLASSES,
} from '#components/alert/alert_styles';
import { type AlertTone } from '#components/alert/alert_tone';
import { slotAttribute } from '#components/shared/ui_slot';

interface ToasterItemIconProps {
	tone: AlertTone;
	isLoading: boolean;
}

/** @internal leading icon of a styled toast (tone icon, or spinner while loading), not part of the public API. */
export function ToasterItemIcon({
	tone,
	isLoading,
}: Readonly<ToasterItemIconProps>) {
	const boxClasses = clsx(
		'ms-h-5 ms-w-5 ms-shrink-0',
		ALERT_ICON_COLOR_CLASSES[tone]
	);

	if (!isLoading) {
		return (
			<span
				aria-hidden="true"
				className={clsx(boxClasses, ALERT_DEFAULT_ICONS[tone])}
				{...slotAttribute('toaster-icon')}
			/>
		);
	}

	return (
		<>
			<span
				aria-hidden="true"
				className={clsx('ms-icon-loading-dots ms-spinner-animated', boxClasses)}
				{...slotAttribute('toaster-icon')}
			/>
			<span
				aria-hidden="true"
				className={clsx('ms-icon-loading ms-spinner-static', boxClasses)}
				{...slotAttribute('toaster-icon')}
			/>
		</>
	);
}
