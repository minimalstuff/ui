import clsx from 'clsx';
import type { CSSProperties, ReactNode, Ref } from 'react';

import { DecorativeIcon } from '#components/shared/decorative_icon';
import type { IconValue } from '#components/shared/icon_value';
import { slotAttribute } from '#components/shared/ui_slot';

type InputFrameProps = {
	startIcon: IconValue | undefined;
	end: ReactNode;
	endRef: Ref<HTMLSpanElement>;
	/** The measured width of `end`, which the field's padding makes room for. */
	endWidth: number;
	/** Whether the field is disabled: its end content then counts as inactive too. */
	isDisabled: boolean;
	unstyled: boolean;
	children: ReactNode;
};

/**
 * The box a field with an icon or an end content sits in: both are drawn over
 * the field itself, so its border, focus ring and label stay the field's own.
 * A field with neither is not wrapped.
 */
export function InputFrame({
	startIcon,
	end,
	endRef,
	endWidth,
	isDisabled,
	unstyled,
	children,
}: Readonly<InputFrameProps>) {
	if (startIcon === undefined && end === undefined) return <>{children}</>;

	return (
		<div
			className="ms-relative ms-w-full"
			style={{ '--ms-input-end-width': `${endWidth}px` } as CSSProperties}
			{...slotAttribute('input-frame')}
		>
			{children}
			{startIcon !== undefined && (
				<span
					className={clsx(
						'ms-pointer-events-none ms-absolute ms-inset-y-0 ms-left-3 ms-flex ms-items-center peer-disabled:ms-opacity-disabled',
						!unstyled && 'ms-text-ink-subtle'
					)}
				>
					<DecorativeIcon
						icon={startIcon}
						className="ms-icon-size-4 ms-shrink-0"
						slot="input-start-icon"
					/>
				</span>
			)}
			{end !== undefined && (
				<span
					ref={endRef}
					aria-disabled={isDisabled ? true : undefined}
					className={clsx(
						'ms-pointer-events-none ms-absolute ms-inset-y-0 ms-right-2 ms-flex ms-items-center ms-gap-1 peer-disabled:ms-opacity-disabled',
						!unstyled && 'ms-text-ink-subtle ms-text-xs'
					)}
					{...slotAttribute('input-end')}
				>
					{end}
				</span>
			)}
		</div>
	);
}
