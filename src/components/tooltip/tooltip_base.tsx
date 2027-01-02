import {
	arrow,
	autoUpdate,
	flip,
	offset,
	shift,
	useFloating,
} from '@floating-ui/react-dom';
import clsx from 'clsx';
import {
	cloneElement,
	isValidElement,
	useCallback,
	useEffect,
	useEffectEvent,
	useId,
	useLayoutEffect,
	useRef,
	useState,
	type FocusEvent,
	type MouseEvent,
	type PointerEvent,
	type ReactNode,
	type Ref,
} from 'react';
import { createPortal } from 'react-dom';

import {
	getAccessibleName,
	normalizeText,
} from '#components/shared/accessible_name';
import { FLOATING_VIEWPORT_PADDING } from '#components/shared/floating';
import { joinIds } from '#components/shared/join_ids';
import { findLandmarkPortalTarget } from '#components/shared/portal_target';
import { getRadiusClass } from '#components/shared/radius';
import { slotAttribute } from '#components/shared/ui_slot';
import {
	useEnterOnPositioned,
	useOverlayState,
} from '#components/shared/use_overlay_state';
import { type TooltipDefaults } from '#components/tooltip/tooltip_defaults';
import { type TooltipPosition } from '#components/tooltip/tooltip_position';
import { mergeRefs } from '#lib/merge_refs';

const OFFSET_FROM_TRIGGER = 8;
const ARROW_SIZE_PX = 8;
const POINTER_LEAVE_GRACE_MS = 100;

const ENTER_TRANSLATE_CLASSES: Record<TooltipPosition, string> = {
	top: 'ms-tooltip-enter-top',
	bottom: 'ms-tooltip-enter-bottom',
	left: 'ms-tooltip-enter-left',
	right: 'ms-tooltip-enter-right',
};

const ARROW_STATIC_SIDE: Record<
	TooltipPosition,
	'top' | 'bottom' | 'left' | 'right'
> = {
	top: 'bottom',
	bottom: 'top',
	left: 'right',
	right: 'left',
};

interface TriggerProps {
	onClick?: (event: MouseEvent) => void;
	'aria-describedby'?: string;
}

export interface TooltipProps extends TooltipDefaults {
	/** Content shown inside the tooltip bubble. */
	content: ReactNode;
	/** The trigger, which must be focusable. */
	children: ReactNode;
	/** Shows `temporaryContent` when the trigger is clicked. */
	showOnClick?: boolean;
	/** Content shown for `temporaryDuration` after a click, announced to screen readers. */
	temporaryContent?: ReactNode;
	/** How long `temporaryContent` stays, in milliseconds. */
	temporaryDuration?: number;
	/** Never shows the tooltip. */
	disabled?: boolean;
	/** Called when `temporaryContent` shows. */
	onTemporaryShow?: () => void;
	/**
	 * Whether the trigger is described by the tooltip (`aria-describedby`).
	 * `true` always describes, `false` never does. By default the trigger is
	 * described unless the tooltip text repeats its accessible name, which
	 * screen readers would otherwise announce twice.
	 */
	describeChild?: boolean;
	/**
	 * Keeps the tooltip open while the pointer moves onto it, so people who zoom
	 * can read long content (WCAG 1.4.13). The tooltip then captures the pointer
	 * and can block clicks on controls it covers: use it for long content away
	 * from other controls.
	 */
	hoverable?: boolean;
	/**
	 * Where the tooltip is rendered. Defaults to the trigger's closest
	 * landmark or dialog (so it stays inside a landmark and inside an open
	 * modal), falling back to `document.body`. Transformed ancestors (such as the modal
	 * panel) can clip it; pass `portalContainer` to escape.
	 */
	portalContainer?: HTMLElement | null;
	/** Attaches to the wrapper `<span>` around `children`, alongside `Tooltip`'s own internal ref. */
	ref?: Ref<HTMLSpanElement>;
}

type TooltipBaseProps = TooltipProps & {
	/** Asked once when the pointer or the focus enters the trigger, which it receives. */
	shouldOpen?: ((trigger: Element) => boolean) | undefined;
	/** Wraps long content instead of keeping it on one line. */
	isWrapping?: boolean;
};

/**
 * @internal `Tooltip` without the `UIProvider` defaults of its type, for the
 * tooltips the library renders inside another component (the one of an
 * `IconButton`). The trigger (`children`) must be focusable, otherwise the tooltip is
 * unreachable by keyboard. Shows on hover (never on touch) and on keyboard
 * (focus-visible) focus; Escape dismisses it.
 * `temporaryContent` is announced to screen readers through a polite status
 * region.
 */
export function TooltipBase({
	content,
	children,
	position = 'top',
	showOnClick = false,
	temporaryContent,
	temporaryDuration = 2000,
	disabled = false,
	radius,
	unstyled = false,
	panelClassName,
	onTemporaryShow,
	className,
	describeChild,
	hoverable = false,
	portalContainer,
	ref,
	shouldOpen,
	isWrapping = false,
}: Readonly<TooltipBaseProps>) {
	const { isMounted, isVisible, setIsVisible, open, close, panelRef } =
		useOverlayState();
	const [showTemporary, setShowTemporary] = useState(false);
	const [isOpenRequested, setIsOpenRequested] = useState(false);
	const tooltipId = useId();
	const arrowRef = useRef<HTMLDivElement>(null);
	const [triggerElement, setTriggerElement] = useState<HTMLSpanElement | null>(
		null
	);
	const [tooltipElement, setTooltipElement] = useState<HTMLDivElement | null>(
		null
	);
	const [repeatsTriggerName, setRepeatsTriggerName] = useState<boolean | null>(
		null
	);
	const temporaryTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
	const pointerLeaveTimeoutRef =
		useRef<ReturnType<typeof setTimeout>>(undefined);

	const { refs, floatingStyles, placement, middlewareData, isPositioned } =
		useFloating({
			placement: position,
			strategy: 'fixed',
			open: isMounted,
			whileElementsMounted: autoUpdate,
			middleware: [
				offset(OFFSET_FROM_TRIGGER),
				flip(),
				shift({ padding: FLOATING_VIEWPORT_PADDING }),
				// oxlint-disable-next-line react/refs -- floating-ui's arrow middleware takes the ref object by design and reads .current at positioning time, not during render
				arrow({ element: arrowRef }),
			],
		});

	const resolvedSide = placement.split('-')[0] as TooltipPosition;

	const showIfOpenRequested = useCallback(
		(isShown: boolean) => {
			if (isOpenRequested) setIsVisible(isShown);
		},
		[isOpenRequested, setIsVisible]
	);

	useEnterOnPositioned(isMounted, isPositioned, showIfOpenRequested);

	// Memoized so React doesn't call it with `null` then the node again on
	// every re-render, which would needlessly reset floating-ui's reference.
	const setTriggerRef = useCallback(
		(node: HTMLSpanElement | null) =>
			mergeRefs<HTMLSpanElement>(
				refs.setReference,
				setTriggerElement,
				ref
			)(node),
		[refs, ref]
	);

	const setTooltipRef = useCallback(
		(node: HTMLDivElement | null) =>
			mergeRefs<HTMLDivElement>(refs.setFloating, setTooltipElement)(node),
		[refs]
	);

	// Measured after commit because the tooltip node (and so its text, which
	// may be any ReactNode) only exists while shown.
	useLayoutEffect(() => {
		const triggerChild = triggerElement?.firstElementChild;
		const isMeasurable = tooltipElement && triggerChild;
		// oxlint-disable-next-line react/set-state-in-effect -- reads the rendered tooltip text from the DOM, which only exists after commit
		setRepeatsTriggerName(
			isMeasurable
				? normalizeText(tooltipElement.textContent) ===
						getAccessibleName(triggerChild)
				: null
		);
	}, [
		triggerElement,
		tooltipElement,
		content,
		temporaryContent,
		showTemporary,
	]);

	const closeTooltip = useCallback(() => {
		setShowTemporary(false);
		setIsOpenRequested(false);
		close();
	}, [close]);

	const showTemporaryContent = () => {
		if (disabled || !temporaryContent) return;
		setShowTemporary(true);
		setIsOpenRequested(true);
		open(isPositioned);
		clearTimeout(temporaryTimeoutRef.current);
		temporaryTimeoutRef.current = setTimeout(closeTooltip, temporaryDuration);
		onTemporaryShow?.();
	};

	const isOpenRefused = () => {
		const trigger = triggerElement?.firstElementChild;
		return shouldOpen !== undefined && !(trigger && shouldOpen(trigger));
	};

	const handleShow = () => {
		if (disabled || isOpenRefused()) return;
		setIsOpenRequested(true);
		open(isPositioned);
	};

	const handleHide = useCallback(() => {
		clearTimeout(temporaryTimeoutRef.current);
		clearTimeout(pointerLeaveTimeoutRef.current);
		closeTooltip();
	}, [closeTooltip]);

	const cancelPendingHide = () => {
		clearTimeout(pointerLeaveTimeoutRef.current);
	};

	const scheduleHide = () => {
		clearTimeout(pointerLeaveTimeoutRef.current);
		pointerLeaveTimeoutRef.current = setTimeout(
			handleHide,
			POINTER_LEAVE_GRACE_MS
		);
	};

	const handleFocus = (event: FocusEvent) => {
		if (!event.target.matches(':focus-visible')) return;
		handleShow();
	};

	const handlePointerEnter = (event: PointerEvent) => {
		if (event.pointerType === 'touch') return;
		cancelPendingHide();
		handleShow();
	};

	const handlePointerLeave = (event: PointerEvent) => {
		if (event.pointerType === 'touch') return;
		if (hoverable) {
			scheduleHide();
			return;
		}
		handleHide();
	};

	const handleTooltipPointerEnter = (event: PointerEvent) => {
		if (event.pointerType === 'touch') return;
		cancelPendingHide();
	};

	useEffect(
		() => () => {
			clearTimeout(temporaryTimeoutRef.current);
			clearTimeout(pointerLeaveTimeoutRef.current);
		},
		[]
	);

	const closeWhenDisabled = useEffectEvent(() => {
		if (isOpenRequested) handleHide();
	});

	useEffect(() => {
		// oxlint-disable-next-line react/set-state-in-effect -- closing runs the timer-driven close path when the disabled prop turns true
		if (disabled) closeWhenDisabled();
	}, [disabled]);

	useEffect(() => {
		if (!isOpenRequested || disabled) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			event.preventDefault();
			handleHide();
		};

		window.addEventListener('keydown', handleKeyDown, true);
		return () => window.removeEventListener('keydown', handleKeyDown, true);
	}, [isOpenRequested, disabled, handleHide]);

	const isTooltipShown = isMounted && !disabled;
	const displayContent =
		showTemporary && temporaryContent ? temporaryContent : content;

	const handleTriggerClick = (event: MouseEvent) => {
		if (showOnClick && temporaryContent) {
			showTemporaryContent();
		}
		if (isValidElement<TriggerProps>(children)) {
			children.props.onClick?.(event);
		}
	};

	const childDescribedBy = isValidElement<TriggerProps>(children)
		? children.props['aria-describedby']
		: undefined;

	const isDescribingChild =
		isTooltipShown &&
		(describeChild ?? (repeatsTriggerName !== null && !repeatsTriggerName));

	const triggerProps: TriggerProps = {
		onClick: handleTriggerClick,
		'aria-describedby': joinIds(
			childDescribedBy,
			isDescribingChild && tooltipId
		),
	};

	const trigger = isValidElement<TriggerProps>(children)
		? // oxlint-disable-next-line react/refs -- triggerProps.onClick reaches temporaryTimeoutRef.current only when the handler fires, never during render
			cloneElement(children, triggerProps)
		: children;

	const arrowX = middlewareData.arrow?.x;
	const arrowY = middlewareData.arrow?.y;
	const arrowStaticSide = ARROW_STATIC_SIDE[resolvedSide];

	return (
		<>
			<span
				ref={setTriggerRef}
				className={clsx('ms-inline-flex', className)}
				onPointerEnter={handlePointerEnter}
				onPointerLeave={handlePointerLeave}
				onFocus={handleFocus}
				onBlur={handleHide}
				{...slotAttribute('tooltip')}
			>
				{trigger}
				{temporaryContent !== undefined && (
					<span role="status" className="ms-sr-only">
						{showTemporary ? temporaryContent : null}
					</span>
				)}
			</span>
			{isTooltipShown &&
				createPortal(
					// Positioning shell: floating-ui owns this node's `transform` (via
					// `floatingStyles`) to place it next to the trigger, so it must
					// never be CSS-transitioned or it visibly slides in from (0, 0)
					// before the first position is computed. The enter/exit animation
					// lives on the inner node instead, which has its own independent
					// transform.
					<div
						ref={setTooltipRef}
						style={floatingStyles}
						className={clsx(
							'ms-z-50 ms-inline-block',
							!hoverable && 'ms-pointer-events-none'
						)}
						onPointerEnter={hoverable ? handleTooltipPointerEnter : undefined}
						onPointerLeave={hoverable ? handlePointerLeave : undefined}
					>
						<div
							ref={panelRef}
							id={tooltipId}
							role="tooltip"
							data-state={isVisible ? 'open' : 'closed'}
							{...slotAttribute('tooltip-panel')}
							className={clsx(
								isWrapping ? 'ms-tooltip-wrap' : 'ms-whitespace-nowrap',
								!unstyled && [
									'ms-px-3 ms-py-1.5 ms-text-sm',
									'ms-scheme ms-font-base ms-text-on-surface-inverse ms-bg-surface-inverse ms-shadow-floating',
									'ms-transition-[opacity,transform] ms-duration-fast ms-ease-out',
									isVisible ? 'ms-opacity-100' : 'ms-opacity-0',
									ENTER_TRANSLATE_CLASSES[resolvedSide],
									getRadiusClass(radius, 'floating'),
								],
								panelClassName
							)}
						>
							{displayContent}
							{!unstyled && (
								<div
									ref={arrowRef}
									style={{
										position: 'absolute',
										width: `${ARROW_SIZE_PX}px`,
										height: `${ARROW_SIZE_PX}px`,
										left: arrowX !== undefined ? `${arrowX}px` : undefined,
										top: arrowY !== undefined ? `${arrowY}px` : undefined,
										[arrowStaticSide]: `-${ARROW_SIZE_PX / 2}px`,
									}}
									className="ms-rotate-45 ms-bg-surface-inverse"
									{...slotAttribute('tooltip-arrow')}
								/>
							)}
						</div>
					</div>,
					portalContainer ?? findLandmarkPortalTarget(triggerElement)
				)}
		</>
	);
}
