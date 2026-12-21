import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { type AlertDefaults } from '#components/alert/alert_defaults';
import { AlertDismissButton } from '#components/alert/alert_dismiss_button';
import {
	ALERT_BUTTON_COLORS,
	ALERT_DEFAULT_ICONS,
	ALERT_ICON_COLOR_CLASSES,
	ALERT_TONE_CLASSES,
} from '#components/alert/alert_styles';
import { type AlertTone } from '#components/alert/alert_tone';
import { DecorativeIcon } from '#components/shared/decorative_icon';
import { IconColorSlot } from '#components/shared/icon_color_slot';
import type { IconValue } from '#components/shared/icon_value';
import { getPanelRadiusClass } from '#components/shared/radius';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { useLabels } from '#components/ui_provider/use_labels';

export type { AlertTone } from '#components/alert/alert_tone';

export interface AlertProps
	extends Omit<ComponentPropsWithRef<'div'>, 'title' | 'role'>, AlertDefaults {
	/**
	 * Bold first line, rendered in a `<div>` and not a heading. For a real
	 * section heading, pass an `<h2>` to `<h6>` element.
	 */
	title?: ReactNode;
	/**
	 * An icon class (for example `i-mdi-alert`) or an element such as an
	 * `<svg>`, replacing the tone's default icon, or `false` for none.
	 * The icon is decorative (`aria-hidden`): state the tone in the text, never
	 * by colour alone.
	 */
	icon?: IconValue | false;
	/** The message, under the title. */
	children?: ReactNode;
	/**
	 * Buttons shown under the text. Recommended: a primary `Button`
	 * `variant="solid"` and a secondary `variant="outline"`, both with the
	 * tone's `color` (info: `info`, success: `success`, warning: `warning`,
	 * danger: `danger`). Avoid `ghost` and `subtle`: a subtle fill equals the
	 * alert fill and is invisible at rest.
	 */
	actions?: ReactNode;
	/**
	 * Shows the close button and is called when it is clicked. The consumer
	 * moves focus once the alert is removed (for example to the next sensible
	 * element).
	 */
	onDismiss?: () => void;
	/** Accessible name of the close button. Defaults to `labels.close`. */
	dismissLabel?: string;
	/**
	 * No role by default: right for a box present from the first render.
	 * Use `role="alert"` for an error inserted after a user action, and
	 * `role="note"` for an aside. There is no `role="status"`: announce changes
	 * through a toast or a live region of your own.
	 */
	role?: 'alert' | 'note';
}

export type { AlertDefaults } from '#components/alert/alert_defaults';

function resolveIcon({
	icon,
	tone,
	unstyled,
}: Readonly<{
	icon: IconValue | false | undefined;
	tone: AlertTone;
	unstyled: boolean;
}>): IconValue | undefined {
	if (icon === false) return undefined;
	if (icon !== undefined) return icon;
	return unstyled ? undefined : ALERT_DEFAULT_ICONS[tone];
}

export function Alert(alertProps: Readonly<AlertProps>) {
	const {
		tone = 'info',
		title,
		icon,
		children,
		actions,
		onDismiss,
		dismissLabel,
		radius,
		unstyled = false,
		className,
		titleClassName,
		actionsClassName,
		dismissButtonClassName,
		...props
	} = useComponentDefaults('Alert', alertProps);
	const labels = useLabels();
	const resolvedIcon = resolveIcon({ icon, tone, unstyled });

	return (
		<div
			className={clsx(
				'ms-flex ms-items-start ms-gap-3',
				!unstyled && [
					'ms-scheme ms-font-base ms-px-4 ms-py-3 ms-border ms-text-sm',
					getPanelRadiusClass(radius, 'panel'),
					ALERT_TONE_CLASSES[tone],
				],
				className
			)}
			{...props}
			{...slotAttribute('alert')}
		>
			{resolvedIcon && (
				<IconColorSlot
					colorClassName={
						!unstyled ? ALERT_ICON_COLOR_CLASSES[tone] : undefined
					}
					slot="alert-icon-color"
				>
					<DecorativeIcon
						icon={resolvedIcon}
						className="ms-icon-size-5 ms-shrink-0"
						slot="alert-icon"
					/>
				</IconColorSlot>
			)}
			<div className="ms-min-w-0 ms-flex-1 ms-break-words">
				{title && (
					<div
						className={clsx('ms-font-semibold', titleClassName)}
						{...slotAttribute('alert-title')}
					>
						{title}
					</div>
				)}
				{children}
				{actions && (
					<div
						className={clsx(
							'ms-mt-2 ms-flex ms-flex-wrap ms-gap-2',
							actionsClassName
						)}
						{...slotAttribute('alert-actions')}
					>
						{actions}
					</div>
				)}
			</div>
			{onDismiss && (
				<AlertDismissButton
					label={dismissLabel ?? labels.close}
					color={ALERT_BUTTON_COLORS[tone]}
					radius={radius}
					unstyled={unstyled}
					className={dismissButtonClassName}
					slotName="alert-dismiss"
					onClick={onDismiss}
				/>
			)}
		</div>
	);
}
