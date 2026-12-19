import clsx from 'clsx';
import { useState } from 'react';

import { ACTIVE_ITEM_FOCUS_OUTLINE } from '#components/shared/focus_styles';
import type { PanelSide } from '#components/shared/panel_resize/panel_side';
import { useHintTooltip } from '#components/shared/panel_resize/use_hint_tooltip';
import type { PanelResizeHandleState } from '#components/shared/panel_resize/use_panel_resize';
import { slotAttribute } from '#components/shared/ui_slot';
import {
	DEFAULT_RESIZE_PANEL_HINT_LABEL,
	DEFAULT_RESIZE_PANEL_LABEL,
} from '#components/ui_provider/ui_labels';
import { useLabels } from '#components/ui_provider/use_labels';

type PanelResizeHandleProps = {
	handle: PanelResizeHandleState;
	side: PanelSide;
	panelId: string;
	slotPrefix: 'side-panel' | 'drawer' | 'sidebar';
	/** Class giving the width of `size`, read by the grip to find the default width. */
	sizeClassName: string;
	unstyled: boolean;
	className: string | undefined;
};

const EDGE_CLASSES: Record<PanelSide, string> = {
	right: 'ms-left-0',
	left: 'ms-right-0',
};

/** @internal the strip along the edge facing the page: drag it, use the arrows on it, click its grip or double-click it. */
export function PanelResizeHandle({
	handle,
	side,
	panelId,
	slotPrefix,
	sizeClassName,
	unstyled,
	className,
}: Readonly<PanelResizeHandleProps>) {
	const labels = useLabels();
	const [wrapper, setWrapper] = useState<HTMLSpanElement | null>(null);
	const HintTooltip = useHintTooltip(wrapper);
	const { valueNow, bounds, isDragging, defaultWidthRef, ...handlers } = handle;
	const wrapperClassName = clsx(
		'ms-inline-flex ms-absolute ms-inset-y-0 ms-w-3 ms-z-10',
		EDGE_CLASSES[side]
	);
	const separator = (
		<div
			role="separator"
			aria-orientation="vertical"
			aria-label={labels.resizePanel ?? DEFAULT_RESIZE_PANEL_LABEL}
			aria-controls={panelId}
			aria-valuenow={valueNow}
			aria-valuemin={Math.round(bounds.min)}
			aria-valuemax={Math.round(bounds.max)}
			tabIndex={0}
			data-dragging={isDragging || undefined}
			className={clsx(
				'ms-group ms-relative ms-w-full ms-h-full ms-cursor-col-resize ms-touch-none ms-select-none',
				!unstyled && ACTIVE_ITEM_FOCUS_OUTLINE,
				className
			)}
			{...handlers}
			{...slotAttribute(`${slotPrefix}-resize-handle`)}
		>
			<span
				aria-hidden="true"
				className={clsx(
					'ms-absolute ms-inset-y-0 ms-w-0.5',
					EDGE_CLASSES[side],
					!unstyled && [
						isDragging
							? 'ms-bg-primary'
							: 'ms-bg-transparent group-[:hover]:ms-bg-focus',
					]
				)}
				{...slotAttribute(`${slotPrefix}-resize-line`)}
			/>
			<span
				aria-hidden="true"
				data-resize-grip=""
				className={clsx(
					'ms-absolute ms-top-1/2 -ms-translate-y-1/2 ms-flex ms-w-6 ms-h-9 ms-items-center',
					side === 'right' ? 'ms-justify-start' : 'ms-justify-end',
					EDGE_CLASSES[side]
				)}
				{...slotAttribute(`${slotPrefix}-resize-grip`)}
			>
				{!unstyled && (
					<span
						className="ms-resize-pill"
						{...slotAttribute(`${slotPrefix}-resize-pill`)}
					/>
				)}
			</span>
		</div>
	);

	return (
		<>
			<div
				ref={defaultWidthRef}
				aria-hidden="true"
				className={clsx(
					'ms-absolute ms-invisible ms-pointer-events-none ms-h-0',
					sizeClassName
				)}
				{...slotAttribute(`${slotPrefix}-resize-default`)}
			/>
			{HintTooltip ? (
				// oxlint-disable-next-line react/static-components -- not created here: the module-level TooltipBase, once its chunk is loaded
				<HintTooltip
					content={labels.resizePanelHint ?? DEFAULT_RESIZE_PANEL_HINT_LABEL}
					position={side === 'right' ? 'left' : 'right'}
					disabled={isDragging}
					className={wrapperClassName}
					hoverable
				>
					{separator}
				</HintTooltip>
			) : (
				<span ref={setWrapper} className={wrapperClassName}>
					{separator}
				</span>
			)}
		</>
	);
}
