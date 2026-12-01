import clsx from 'clsx';
import { type ReactNode } from 'react';

import { AlertDismissButton } from '#components/alert/alert_dismiss_button';
import {
	ALERT_BUTTON_COLORS,
	ALERT_ICON_COLOR_CLASSES,
	ALERT_DEFAULT_ICONS,
} from '#components/alert/alert_styles';
import { type AlertTone } from '#components/alert/alert_tone';
import { buildButtonClassName } from '#components/button/build_button_class_name';
import { Button } from '#components/button/button';
import { getPanelRadiusClass, type Radius } from '#components/shared/radius';
import { ToastTimerBar } from '#components/toast/toast_timer_bar';
import { TOAST_TONE_CLASSES } from '#components/toast/toast_tone_classes';
import { type ToastAction } from '#components/toast/toast_types';

interface ToasterItemContentProps {
	tone: AlertTone;
	message: ReactNode;
	description?: string;
	action?: ToastAction;
	radius: Radius | undefined;
	unstyled: boolean;
	closeLabel: string;
	timerDuration: number | null;
	isTimerRunning: boolean;
	timerKey: number;
	onAction: () => void;
	onDismiss: () => void;
}

/** @internal visual content of one toast, not part of the public API. */
export function ToasterItemContent({
	tone,
	message,
	description,
	action,
	radius,
	unstyled,
	closeLabel,
	timerDuration,
	isTimerRunning,
	timerKey,
	onAction,
	onDismiss,
}: Readonly<ToasterItemContentProps>) {
	return (
		<div
			className={clsx(
				'ms-flex ms-items-start ms-gap-3',
				!unstyled && [
					'ms-relative ms-overflow-hidden ms-px-4 ms-py-3 ms-border ms-text-sm',
					getPanelRadiusClass(radius, 'panel'),
					TOAST_TONE_CLASSES[tone],
				]
			)}
		>
			{!unstyled && (
				<span
					aria-hidden="true"
					className={clsx(
						'ms-h-5 ms-w-5 ms-shrink-0',
						ALERT_DEFAULT_ICONS[tone],
						ALERT_ICON_COLOR_CLASSES[tone]
					)}
				/>
			)}
			<div className="ms-min-w-0 ms-flex-1 ms-break-words">
				<div data-ms-toast-text="">
					<div className={clsx(description && 'ms-font-semibold')}>
						{message}
					</div>
					{description && <div>{description}</div>}
				</div>
				{action && (
					<div className="ms-mt-2">
						{unstyled ? (
							<Button unstyled onClick={onAction}>
								{action.label}
							</Button>
						) : (
							<button
								type="button"
								className={buildButtonClassName({
									size: 'sm',
									variant: 'solid',
									color: ALERT_BUTTON_COLORS[tone],
									radius,
									radiusFamily: 'panel',
								})}
								onClick={onAction}
							>
								{action.label}
							</button>
						)}
					</div>
				)}
			</div>
			<AlertDismissButton
				label={closeLabel}
				color={ALERT_BUTTON_COLORS[tone]}
				radius={radius}
				unstyled={unstyled}
				onClick={onDismiss}
			/>
			{timerDuration !== null && (
				<ToastTimerBar
					key={timerKey}
					duration={timerDuration}
					isRunning={isTimerRunning}
					isStyled={!unstyled}
				/>
			)}
		</div>
	);
}
