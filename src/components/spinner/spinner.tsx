import clsx from 'clsx';
import { useEffect, useState, type ComponentPropsWithRef } from 'react';

import { type ControlSize } from '#components/shared/sizes';
import { slotAttribute } from '#components/shared/ui_slot';
import { type SpinnerDefaults } from '#components/spinner/spinner_defaults';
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

const ICON_SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-icon-size-3.5',
	sm: 'ms-icon-size-4',
	md: 'ms-icon-size-5',
	lg: 'ms-icon-size-6',
};

export type SpinnerProps = Omit<ComponentPropsWithRef<'span'>, 'children'> & {
	/** Visible text next to the icon. Without it, `labels.loading` is announced instead. */
	label?: string;
} & SpinnerDefaults;

export type { SpinnerDefaults } from '#components/spinner/spinner_defaults';

/**
 * A loading indicator exposed as a `role="status"` live region. It uses the
 * icon `Button` shows while loading; under `prefers-reduced-motion` it swaps
 * to a static icon.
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
		unstyled = false,
		className,
		iconClassName,
		labelClassName,
		...rest
	} = useComponentDefaults<typeof spinnerProps>('Spinner', spinnerProps);
	const labels = useLabels();
	const [isAnnounced, setIsAnnounced] = useState(false);

	useEffect(() => {
		const timeoutId = setTimeout(
			() => setIsAnnounced(true),
			ANNOUNCEMENT_DELAY
		);
		return () => clearTimeout(timeoutId);
	}, []);

	const text = label ?? labels.loading;
	const iconClasses = clsx(!unstyled && ICON_SIZE_CLASSES[size], iconClassName);

	return (
		<span
			role="status"
			{...rest}
			className={clsx(
				!unstyled && [ROOT_CLASSES, SIZE_CLASSES[size]],
				className
			)}
			{...slotAttribute('spinner')}
		>
			<span
				className={clsx(
					'ms-icon-loading-dots ms-spinner-animated',
					iconClasses
				)}
				aria-hidden="true"
				{...slotAttribute('spinner-icon')}
			/>
			<span
				className={clsx('ms-icon-loading ms-spinner-static', iconClasses)}
				aria-hidden="true"
				{...slotAttribute('spinner-icon')}
			/>
			{isAnnounced && (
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
