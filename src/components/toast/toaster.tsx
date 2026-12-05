import clsx from 'clsx';
import { useMemo, useRef, type FocusEvent } from 'react';
import { createPortal } from 'react-dom';

import { ACTIVE_ITEM_FOCUS_OUTLINE } from '#components/shared/focus_styles';
import { slotAttribute } from '#components/shared/ui_slot';
import { type ToasterDefaults } from '#components/toast/toaster_defaults';
import { ToasterItem } from '#components/toast/toaster_item';
import { TOASTER_POSITION_CLASSES } from '#components/toast/toaster_styles';
import { useIsActiveToaster } from '#components/toast/use_is_active_toaster';
import { useToastAnnouncer } from '#components/toast/use_toast_announcer';
import {
	TOASTER_JUMP_KEY,
	useToasterHotkey,
} from '#components/toast/use_toaster_hotkey';
import {
	DEFAULT_CLOSE_NOTIFICATION_LABEL,
	DEFAULT_NOTIFICATIONS_LABEL,
} from '#components/ui_provider/ui_labels';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { useLabels } from '#components/ui_provider/use_labels';
import { useToastStore } from '#stores/toast_store/toast_store';

export type { ToasterPosition } from '#components/toast/toaster_position';

export interface ToasterProps extends ToasterDefaults {}

export type { ToasterDefaults } from '#components/toast/toaster_defaults';

function ToasterView({
	position = 'bottom-right',
	radius,
	unstyled,
	className,
	toastClassName,
}: Readonly<ToasterProps>) {
	const labels = useLabels();
	const entries = useToastStore((state) => state.entries);
	const listRef = useRef<HTMLOListElement>(null);
	const politeRef = useRef<HTMLDivElement>(null);
	const assertiveRef = useRef<HTMLDivElement>(null);
	const regionRef = useRef<HTMLElement>(null);
	const previousFocusRef = useRef<HTMLElement | null>(null);
	useToasterHotkey({ regionRef, previousFocusRef });
	useToastAnnouncer({ entries, listRef, politeRef, assertiveRef });

	const isTop = position.startsWith('top');
	const visualEntries = useMemo(
		() => (isTop ? [...entries].reverse() : entries),
		[entries, isTop]
	);

	const handleFocus = (event: FocusEvent<HTMLElement>) => {
		const origin = event.relatedTarget;
		if (event.currentTarget.contains(origin)) return;
		previousFocusRef.current = origin instanceof HTMLElement ? origin : null;
	};

	return createPortal(
		<div
			className={clsx(
				'ms-toaster',
				TOASTER_POSITION_CLASSES[position],
				className
			)}
			{...slotAttribute('toaster')}
		>
			<section
				ref={regionRef}
				data-ms-toaster-region=""
				aria-keyshortcuts={TOASTER_JUMP_KEY}
				aria-label={labels.notifications ?? DEFAULT_NOTIFICATIONS_LABEL}
				tabIndex={-1}
				className={clsx(
					'-ms-m-2 ms-toaster-region-height ms-overflow-y-auto ms-overscroll-contain ms-p-2',
					ACTIVE_ITEM_FOCUS_OUTLINE
				)}
				onFocus={handleFocus}
				{...slotAttribute('toaster-region')}
			>
				<ol
					ref={listRef}
					className="ms-m-0 ms-flex ms-list-none ms-flex-col ms-gap-2 ms-p-0"
					{...slotAttribute('toaster-list')}
				>
					{visualEntries.map((entry) => (
						<ToasterItem
							key={entry.id}
							entry={entry}
							position={position}
							toasterRadius={radius}
							toasterUnstyled={unstyled}
							toastClassName={toastClassName}
							closeLabel={
								labels.closeNotification ?? DEFAULT_CLOSE_NOTIFICATION_LABEL
							}
							previousFocusRef={previousFocusRef}
						/>
					))}
				</ol>
			</section>
			<div
				ref={politeRef}
				role="status"
				className="ms-sr-only"
				{...slotAttribute('toaster-announcer')}
			/>
			<div
				ref={assertiveRef}
				role="alert"
				className="ms-sr-only"
				{...slotAttribute('toaster-announcer')}
			/>
		</div>,
		document.body
	);
}

/**
 * Renders the toasts shown with `toast()`. Mount it once at the app root; only
 * the first mounted Toaster renders, any other warns in development and
 * renders nothing. It renders nothing on the server and on the first client
 * render. Toasts sit above `Modal` and `Drawer` (`z-[60]`) and never block
 * the page outside themselves. The stack scrolls when it is taller than the
 * viewport.
 *
 * Press F8 to jump to the toasts and F8 again to go back to where focus was;
 * Escape closes the focused toast. F8 is inactive while a Modal or Drawer is
 * open, and when no toast is open.
 *
 * While a Modal is open its Tab trap leaves the toasts unreachable by
 * keyboard. This is why warning and error toasts, and toasts with an action,
 * stay until dismissed.
 *
 * Unmounting the last Toaster empties the toast store in a microtask, so a
 * `toast()` called in the same synchronous turn right after unmounting it is
 * dropped.
 *
 * `UIProvider` can set the position, radius and classes of the Toaster
 * (`components={{ Toaster: { position: 'top-center' } }}`); mount the Toaster
 * inside the provider. `toast()` can be called from anywhere, provider or not:
 * the toasts render in the Toaster, so they follow the defaults of the
 * provider the Toaster sits in.
 *
 * Offsets come from two CSS custom properties: `--ms-toast-offset-bottom`
 * and `--ms-toast-offset-top` (default: 1rem plus the safe-area inset).
 */
export function Toaster(toasterProps: Readonly<ToasterProps>) {
	const mergedProps = useComponentDefaults('Toaster', toasterProps);
	const isActive = useIsActiveToaster();
	if (!isActive) return null;
	return <ToasterView {...mergedProps} />;
}
