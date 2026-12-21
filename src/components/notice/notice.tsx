import clsx from 'clsx';
import {
	Children,
	type ComponentPropsWithRef,
	type ReactNode,
	type Ref,
} from 'react';

import { type NoticeDefaults } from '#components/notice/notice_defaults';
import { NoticeDismissButton } from '#components/notice/notice_dismiss_button';
import {
	NoticeRoot,
	type NoticeRootProps,
} from '#components/notice/notice_root';
import {
	NOTICE_ACCENT_CLASSES,
	NOTICE_BORDER_CLASSES,
	NOTICE_DEFAULT_ICONS,
} from '#components/notice/notice_styles';
import { DecorativeIcon } from '#components/shared/decorative_icon';
import { IconColorSlot } from '#components/shared/icon_color_slot';
import type { IconValue } from '#components/shared/icon_value';
import { getPanelRadiusClass } from '#components/shared/radius';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { useLabels } from '#components/ui_provider/use_labels';

export interface NoticeProps
	extends Omit<ComponentPropsWithRef<'div'>, 'role' | 'ref'>, NoticeDefaults {
	/**
	 * The element rendered, `div` by default. `output` is announced like
	 * `role="status"` without a role. A `section` becomes a landmark only once
	 * you name it (`aria-label`).
	 */
	as?: NoticeRootProps['as'];
	/** Ref to the root element. */
	ref?: Ref<HTMLElement>;
	/**
	 * The text, on one line when it fits. Without it the notice renders as an
	 * empty element with no look, no icon and no button: keep an
	 * `as="output"` notice mounted and fill it when the message appears.
	 */
	children?: ReactNode;
	/**
	 * An icon class (for example `i-mdi-information`) or an element such as an
	 * `<svg>`, replacing the tone's default icon, or `false` for none.
	 * The icon is decorative (`aria-hidden`): state the tone in the text, never
	 * by colour alone.
	 */
	icon?: IconValue | false;
	/**
	 * Buttons after the text, wrapping below it when there is no room.
	 * Recommended: one `Button` `size="sm"` `variant="outline"`
	 * `color="neutral"`.
	 */
	actions?: ReactNode;
	/**
	 * Shows the close button and is called when it is clicked. The consumer
	 * moves focus once the notice is removed (for example to the next sensible
	 * element).
	 */
	onDismiss?: () => void;
	/** Accessible name of the close button. Defaults to `labels.close`. */
	dismissLabel?: string;
	/**
	 * No role by default: right for a notice present from the first render.
	 * For a message that appears by itself, use `as="output"` (or
	 * `role="status"`) on a notice that is already mounted without text (a live
	 * region inserted with its text is not reliably announced). Use
	 * `role="alert"` for an error inserted after a user action, and
	 * `role="note"` for an aside.
	 */
	role?: 'status' | 'alert' | 'note';
}

export type { NoticeDefaults } from '#components/notice/notice_defaults';

function resolveIcon({
	icon,
	defaultIcon,
	unstyled,
}: Readonly<{
	icon: IconValue | false | undefined;
	defaultIcon: string;
	unstyled: boolean;
}>): IconValue | undefined {
	if (icon === false) return undefined;
	if (icon !== undefined) return icon;
	return unstyled ? undefined : defaultIcon;
}

function hasContent(children: ReactNode): boolean {
	return Children.toArray(children).some((child) => child !== '');
}

/**
 * A one-line message in a bar: icon, text, and an optional button at the end.
 * The tone colours the icon and the outline; `--ms-notice-color` replaces it
 * with any colour. For a boxed message with a title, use `Alert`.
 */
export function Notice(noticeProps: Readonly<NoticeProps>) {
	const {
		as = 'div',
		tone = 'info',
		icon,
		children,
		actions,
		onDismiss,
		dismissLabel,
		radius,
		unstyled = false,
		className,
		contentClassName,
		actionsClassName,
		dismissButtonClassName,
		...props
	} = useComponentDefaults('Notice', noticeProps);
	const labels = useLabels();

	if (!hasContent(children)) {
		return <NoticeRoot as={as} {...props} {...slotAttribute('notice')} />;
	}

	const resolvedIcon = resolveIcon({
		icon,
		defaultIcon: NOTICE_DEFAULT_ICONS[tone],
		unstyled,
	});

	return (
		<NoticeRoot
			as={as}
			className={clsx(
				'ms-flex ms-flex-wrap ms-items-center ms-gap-x-3 ms-gap-y-2',
				!unstyled && [
					'ms-scheme ms-font-base ms-py-2.5 ms-pl-3.5 ms-pr-3 ms-border ms-text-sm ms-text-ink',
					'ms-notice',
					NOTICE_BORDER_CLASSES[tone],
					getPanelRadiusClass(radius, 'panel'),
				],
				className
			)}
			{...props}
			{...slotAttribute('notice')}
		>
			{resolvedIcon && (
				<IconColorSlot
					colorClassName={!unstyled ? NOTICE_ACCENT_CLASSES[tone] : undefined}
					slot="notice-icon-color"
				>
					<DecorativeIcon
						icon={resolvedIcon}
						className="ms-icon-size-5 ms-shrink-0"
						slot="notice-icon"
					/>
				</IconColorSlot>
			)}
			<div
				className={clsx(
					'ms-min-w-0 ms-grow ms-basis-44 ms-break-words',
					contentClassName
				)}
				{...slotAttribute('notice-content')}
			>
				{children}
			</div>
			{actions && (
				<div
					className={clsx('ms-flex ms-flex-wrap ms-gap-2', actionsClassName)}
					{...slotAttribute('notice-actions')}
				>
					{actions}
				</div>
			)}
			{onDismiss && (
				<NoticeDismissButton
					label={dismissLabel ?? labels.close}
					radius={radius}
					unstyled={unstyled}
					className={dismissButtonClassName}
					onClick={onDismiss}
				/>
			)}
		</NoticeRoot>
	);
}
