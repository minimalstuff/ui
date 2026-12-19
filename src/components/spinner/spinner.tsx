import clsx from 'clsx';
import { useEffect, useState, type ComponentPropsWithRef } from 'react';

import { type ControlSize } from '#components/shared/sizes';
import { slotAttribute } from '#components/shared/ui_slot';
import {
	type SpinnerDefaults,
	type SpinnerShape,
} from '#components/spinner/spinner_defaults';
import { SpinnerIcon } from '#components/spinner/spinner_icon';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { useLabels } from '#components/ui_provider/use_labels';

const ANNOUNCEMENT_DELAY = 0;

const ROOT_CLASSES =
	'ms-scheme ms-font-base ms-inline-flex ms-items-center ms-gap-2';

const SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-text-xs',
	sm: 'ms-text-sm',
	md: 'ms-text-sm',
	lg: 'ms-text-base',
};

const SHAPE_COLOR_CLASSES: Record<SpinnerShape, string> = {
	dots: '',
	ring: 'ms-spinner-ring-color',
};

const ICON_SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-icon-size-3.5',
	sm: 'ms-icon-size-4',
	md: 'ms-icon-size-5',
	lg: 'ms-icon-size-6',
};

type SpinnerAnnouncement =
	| {
			decorative?: false;
			/** Visible text next to the icon. Without it, `labels.loading` is announced instead. */
			label?: string;
	  }
	| {
			/**
			 * Hides the spinner from assistive technology: no `role="status"`, no
			 * label, `aria-hidden`. For a spinner next to a text that already says
			 * what is going on. It announces nothing: if that text must be heard when
			 * it changes, announce it from your own live region.
			 */
			decorative: true;
			label?: never;
	  };

export type SpinnerProps = Omit<ComponentPropsWithRef<'span'>, 'children'> &
	SpinnerAnnouncement &
	SpinnerDefaults;

export type {
	SpinnerDefaults,
	SpinnerShape,
} from '#components/spinner/spinner_defaults';

/**
 * A loading indicator exposed as a `role="status"` live region, unless it is
 * `decorative`. With `shape="dots"` it uses the icon `Button` shows while
 * loading and swaps to a static icon under `prefers-reduced-motion`; with
 * `shape="ring"` it spins a three-quarter ring, which pulses in place instead
 * under `prefers-reduced-motion`. The ring is drawn in the primary colour, and
 * takes the text colour inside a button, a link or a `Badge` so it stays
 * visible on a filled one.
 *
 * The region is empty on first render and filled right after mount, because
 * many screen readers ignore a live region inserted already filled. The most
 * robust setup is still a persistent `role="status"` wrapper in your own
 * markup that stays mounted while a `Spinner` appears and disappears inside it.
 */
export function Spinner(spinnerProps: Readonly<SpinnerProps>) {
	const {
		size = 'md',
		label,
		shape = 'dots',
		decorative = false,
		unstyled = false,
		className,
		iconClassName,
		labelClassName,
		...rest
	} = useComponentDefaults<typeof spinnerProps>('Spinner', spinnerProps);
	const labels = useLabels();
	const [isAnnounced, setIsAnnounced] = useState(false);

	useEffect(() => {
		if (decorative) return;
		const timeoutId = setTimeout(
			() => setIsAnnounced(true),
			ANNOUNCEMENT_DELAY
		);
		return () => {
			clearTimeout(timeoutId);
			setIsAnnounced(false);
		};
	}, [decorative]);

	const text = label ?? labels.loading;
	const iconClasses = clsx(
		!unstyled && [ICON_SIZE_CLASSES[size], SHAPE_COLOR_CLASSES[shape]],
		iconClassName
	);

	return (
		<span
			role={decorative ? undefined : 'status'}
			{...rest}
			{...(decorative && { 'aria-hidden': true })}
			className={clsx(
				!unstyled && [ROOT_CLASSES, SIZE_CLASSES[size]],
				className
			)}
			{...slotAttribute('spinner')}
		>
			<SpinnerIcon shape={shape} className={iconClasses} />
			{isAnnounced && !decorative && (
				<span
					className={label === undefined ? 'ms-sr-only' : labelClassName}
					{...slotAttribute('spinner-label')}
				>
					{text}
				</span>
			)}
		</span>
	);
}
