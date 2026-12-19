import clsx from 'clsx';
import { type ReactNode } from 'react';

import type { ConfirmModalColor } from '#components/modal/confirm_modal_defaults';
import { slotAttribute } from '#components/shared/ui_slot';

const BADGE_ICON: Record<ConfirmModalColor, string> = {
	danger: 'ms-icon-danger',
	primary: 'ms-icon-help',
	success: 'ms-icon-success',
	info: 'ms-icon-info',
};

const BADGE_COLOR_CLASSES: Record<ConfirmModalColor, string> = {
	danger: 'ms-bg-danger-soft ms-text-danger-ink',
	primary: 'ms-bg-info-soft ms-text-info-ink',
	success: 'ms-bg-success-soft ms-text-success-ink',
	info: 'ms-bg-info-soft ms-text-info-ink',
};

/** @internal the badge-and-title header of `ConfirmModal` — not part of the public API. */
export function ConfirmModalTitle({
	title,
	color,
}: {
	title: ReactNode;
	color: ConfirmModalColor;
}) {
	return (
		<div
			className="ms-flex ms-items-center ms-gap-3"
			{...slotAttribute('confirm-modal-title-row')}
		>
			<span
				className={clsx(
					'ms-flex ms-h-9 ms-w-9 ms-shrink-0 ms-items-center ms-justify-center ms-rounded-pill',
					BADGE_COLOR_CLASSES[color]
				)}
				aria-hidden="true"
				{...slotAttribute('confirm-modal-icon')}
			>
				<span
					className={clsx(BADGE_ICON[color], 'ms-h-5 ms-w-5')}
					{...slotAttribute('confirm-modal-glyph')}
				/>
			</span>
			{title}
		</div>
	);
}
