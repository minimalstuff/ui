import clsx from 'clsx';
import { type ReactNode } from 'react';

import { AlertDismissButton } from '#components/alert/alert_dismiss_button';
import {
	ALERT_BUTTON_COLORS,
	ALERT_ICON_COLOR_CLASSES,
	ALERT_DEFAULT_ICONS,
	ALERT_TONE_CLASSES,
} from '#components/alert/alert_styles';
import { type AlertTone } from '#components/alert/alert_tone';
import { buildButtonClassName } from '#components/button/build_button_class_name';
import { ButtonBase } from '#components/button/button_base';
import { getPanelRadiusClass, type Radius } from '#components/shared/radius';
import { slotAttribute } from '#components/shared/ui_slot';
import { ToastTimerBar } from '#components/toast/toast_timer_bar';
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
					ALERT_TONE_CLASSES[tone],
				]
			)}
			{...slotAttribute('toaster-content')}
		>
			{!unstyled && (
				<span
					aria-hidden="true"
					className={clsx(
						'ms-h-5 ms-w-5 ms-shrink-0',
						ALERT_DEFAULT_ICONS[tone],
						ALERT_ICON_COLOR_CLASSES[tone]
					)}
					{...slotAttribute('toaster-icon')}
				/>
			)}
			<div className="ms-min-w-0 ms-flex-1 ms-break-words">
				<div data-ms-toast-text="">
					<div
						className={clsx(description && 'ms-font-semibold')}
						{...slotAttribute('toaster-message')}
					>
						{message}
					</div>
					{description && <div>{description}</div>}
				</div>
				{action && (
					<div className="ms-mt-2" {...slotAttribute('toaster-actions')}>
						{unstyled ? (
							<ButtonBase unstyled onClick={onAction} slotName="toaster-action">
								{action.label}
							</ButtonBase>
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
								{...slotAttribute('toaster-action')}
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
				slotName="toaster-dismiss"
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
