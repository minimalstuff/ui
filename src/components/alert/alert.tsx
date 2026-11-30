import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { AlertDismissButton } from '#components/alert/alert_dismiss_button';
import {
	ALERT_BUTTON_COLORS,
	ALERT_DEFAULT_ICONS,
	ALERT_ICON_COLOR_CLASSES,
	ALERT_TONE_CLASSES,
} from '#components/alert/alert_styles';
import { type AlertTone } from '#components/alert/alert_tone';
import { IconColorSlot } from '#components/shared/icon_color_slot';
import { getPanelRadiusClass, type Radius } from '#components/shared/radius';
import { useLabels } from '#components/ui_provider/use_labels';

export type { AlertTone } from '#components/alert/alert_tone';

export interface AlertProps extends Omit<
	ComponentPropsWithRef<'div'>,
	'title' | 'role'
> {
	/** Colour and default icon of the alert. Defaults to `'info'`. */
	tone?: AlertTone;
	/**
	 * Bold first line, rendered in a `<div>` and not a heading. For a real
	 * section heading, pass an `<h2>` to `<h6>` element.
	 */
	title?: ReactNode;
	/**
	 * UnoCSS icon class replacing the tone's default icon, or `false` for none.
	 * The icon is decorative (`aria-hidden`): state the tone in the text, never
	 * by colour alone.
	 */
	icon?: string | false;
	children?: ReactNode;
	/**
	 * Buttons shown under the text. Recommended: a primary `Button`
	 * `variant="solid"` and a secondary `variant="outline"`, both with the
	 * tone's `color` (info: `primary`, success: `success`, warning: `warning`,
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
	/** Corner radius. `full` caps at `lg`. Absent, it reads the `panel` family (`--ms-radius-panel`). */
	radius?: Radius;
	/**
	 * Strips surface, border, padding, radius, font size, tone colours and the
	 * default icon. Keeps the layout, the bold title and the actions row.
	 */
	unstyled?: boolean;
}

function resolveIconClass({
	icon,
	tone,
	unstyled,
}: Readonly<{
	icon: string | false | undefined;
	tone: AlertTone;
	unstyled: boolean;
}>): string | undefined {
	if (icon === false) return undefined;
	if (icon !== undefined) return icon;
	return unstyled ? undefined : ALERT_DEFAULT_ICONS[tone];
}

export function Alert({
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
	...props
}: Readonly<AlertProps>) {
	const labels = useLabels();
	const iconClass = resolveIconClass({ icon, tone, unstyled });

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
		>
			{iconClass && (
				<IconColorSlot
					colorClassName={
						!unstyled ? ALERT_ICON_COLOR_CLASSES[tone] : undefined
					}
				>
					<span
						aria-hidden="true"
						className={clsx('ms-h-5 ms-w-5 ms-shrink-0', iconClass)}
					/>
				</IconColorSlot>
			)}
			<div className="ms-min-w-0 ms-flex-1 ms-break-words">
				{title && <div className="ms-font-semibold">{title}</div>}
				{children}
				{actions && (
					<div className="ms-mt-2 ms-flex ms-flex-wrap ms-gap-2">{actions}</div>
				)}
			</div>
			{onDismiss && (
				<AlertDismissButton
					label={dismissLabel ?? labels.close}
					color={ALERT_BUTTON_COLORS[tone]}
					radius={radius}
					unstyled={unstyled}
					onClick={onDismiss}
				/>
			)}
		</div>
	);
}
