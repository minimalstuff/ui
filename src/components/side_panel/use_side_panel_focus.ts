import {
	type RefObject,
	useEffect,
	useEffectEvent,
	useLayoutEffect,
	useRef,
	useState,
} from 'react';

import { canReclaimFocus } from '#components/shared/can_reclaim_focus';
import { getMainElement } from '#components/shared/get_main_element';

type SidePanelFocusOptions = {
	isOpen: boolean;
	focusOnOpen: boolean;
	panelRef: RefObject<HTMLElement | null>;
	headingRef: RefObject<HTMLElement | null>;
	initialFocusRef: RefObject<HTMLElement | null> | undefined;
	returnFocusRef: RefObject<HTMLElement | null> | undefined;
};

/** Read during the first render, before any child `autoFocus` is applied at commit. */
function captureActiveElement(): HTMLElement | null {
	if (typeof document === 'undefined') return null;
	return document.activeElement instanceof HTMLElement
		? document.activeElement
		: null;
}

/**
 * Keeps `hasFocusInsideRef` in step with where focus is, from native events
 * instead of reading `document.activeElement` at close time: by then the close
 * commit may already have hidden the panel, and Safari does not focus a button
 * pressed with the mouse, so a press inside the panel counts as being inside
 * until focus or a press lands anywhere outside it.
 * Focus leaving while the panel is closing is not recorded: it is the close
 * itself, not the user, moving it.
 */
function trackFocusInside(
	panel: HTMLElement,
	isOpenRef: RefObject<boolean>,
	hasFocusInsideRef: RefObject<boolean>
): () => void {
	hasFocusInsideRef.current = panel.contains(document.activeElement);

	const markInside = () => {
		hasFocusInsideRef.current = true;
	};
	const handleFocusOut = (event: FocusEvent) => {
		if (!isOpenRef.current) return;
		const isStayingInside =
			event.relatedTarget instanceof Node &&
			panel.contains(event.relatedTarget);
		if (!isStayingInside) hasFocusInsideRef.current = false;
	};

	const handleOutsideInteraction = (event: Event) => {
		const isOutside = !(
			event.target instanceof Node && panel.contains(event.target)
		);
		if (isOutside && isOpenRef.current) hasFocusInsideRef.current = false;
	};

	panel.addEventListener('focusin', markInside);
	panel.addEventListener('pointerdown', markInside);
	panel.addEventListener('focusout', handleFocusOut);
	document.addEventListener('focusin', handleOutsideInteraction);
	document.addEventListener('pointerdown', handleOutsideInteraction);
	return () => {
		document.removeEventListener('focusin', handleOutsideInteraction);
		document.removeEventListener('pointerdown', handleOutsideInteraction);
		panel.removeEventListener('focusin', markInside);
		panel.removeEventListener('pointerdown', markInside);
		panel.removeEventListener('focusout', handleFocusOut);
	};
}

function pickConnected(
	...candidates: readonly (HTMLElement | null | undefined)[]
): HTMLElement | null {
	return candidates.find((element) => element?.isConnected) ?? null;
}

/**
 * Focus handling of a non-modal panel, driven by explicit signals only. On
 * open, focus moves in only when `focusOnOpen` is true at that moment (to
 * `initialFocusRef`, else the heading). On close, focus moves out only when it
 * was inside the panel (to `returnFocusRef`, else the element focused when the
 * panel opened, else `<main>`), so a panel closed from elsewhere never steals
 * focus.
 */
export function useSidePanelFocus({
	isOpen,
	focusOnOpen,
	panelRef,
	headingRef,
	initialFocusRef,
	returnFocusRef,
}: Readonly<SidePanelFocusOptions>): void {
	const [mountOpener] = useState(captureActiveElement);
	const openerRef = useRef<HTMLElement | null>(mountOpener);
	const hadFocusInsideRef = useRef(false);
	const isOpenRef = useRef(isOpen);

	const moveFocusIn = useEffectEvent(() => {
		if (!focusOnOpen) return;
		(initialFocusRef?.current ?? headingRef.current)?.focus({
			preventScroll: true,
		});
	});

	const moveFocusOut = useEffectEvent(() => {
		if (!hadFocusInsideRef.current) return;
		hadFocusInsideRef.current = false;
		if (!canReclaimFocus(panelRef.current)) return;
		const target = pickConnected(
			returnFocusRef?.current,
			openerRef.current,
			getMainElement()
		);
		target?.focus({ preventScroll: true });
	});

	useEffect(() => {
		if (!isOpen) return;
		const activeElement = captureActiveElement();
		if (activeElement && !panelRef.current?.contains(activeElement)) {
			openerRef.current = activeElement;
		}
		moveFocusIn();
	}, [isOpen, panelRef]);

	useLayoutEffect(() => {
		isOpenRef.current = isOpen;
	}, [isOpen]);

	useEffect(() => {
		const panel = panelRef.current;
		if (!panel) return;
		return trackFocusInside(panel, isOpenRef, hadFocusInsideRef);
	}, [panelRef]);

	useEffect(() => {
		if (isOpen) return;
		moveFocusOut();
	}, [isOpen]);
}
