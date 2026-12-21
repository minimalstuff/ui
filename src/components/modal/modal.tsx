import { type ReactNode, type RefObject, useState } from 'react';
import { createCallable } from 'react-call';

import { CALLABLE_RELEASE_DELAY_MS } from '#components/modal/callable_release_delay';
import { DismissGuardContext } from '#components/modal/dismiss_guard_context';
import { HotkeysDisabler } from '#components/modal/hotkeys_disabler';
import { type ModalDefaults } from '#components/modal/modal_defaults';
import { ModalShell, type ModalRole } from '#components/modal/modal_shell';
import { useGuardedDismiss } from '#components/modal/use_guarded_dismiss';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type {
	ModalRole,
	ModalSize,
	ModalHeight,
	ModalPhoneLayout,
} from '#components/modal/modal_shell';
export type { ModalDefaults } from '#components/modal/modal_defaults';

type ModalRenderProp = ReactNode | ((close: () => void) => ReactNode);

type ModalAccessibleName =
	| {
			/** Header title, which also names the dialog. */
			title: NonNullable<ReactNode>;
			'aria-label'?: undefined;
	  }
	| {
			title?: undefined;
			/** Names the dialog when there is no `title`; ignored when `title` is set since the title labels it. */
			'aria-label': string;
	  };

export type ModalProps = {
	/** Body of the dialog; a function receives `close`, which closes it. A `ModalFooter` anywhere in the content is pinned under it. */
	children: ModalRenderProp;
	/** Whether Escape, a click on the backdrop and the close button close the dialog. Defaults to `true`; `false` leaves the content to close it. */
	dismissible?: boolean;
	/** Accessible name of the close button. Absent, it reads the `close` label of `UIProvider`. */
	closeLabel?: string;
	/** `alertdialog` for urgent messages that need a response (describes the dialog by its content); pair with `dismissible={false}` when it must not be dismissed. */
	role?: ModalRole;
	/** Wins over the first-tabbable rule for where focus lands on open; may point at an element in the content or in a `ModalFooter`. */
	initialFocusRef?: RefObject<HTMLElement | null>;
	/** Where focus goes when the dialog closes, when it holds a connected element; wins over the element focused when the dialog opened. Use it when the opener may be gone by then (a deleted row, an emptied list). Must be focusable: give a heading or container `tabIndex={-1}`. Read when the dialog closes, so it may point at an element rendered after it opened. Focus already moved elsewhere in the page by then stays there. */
	returnFocusRef?: RefObject<HTMLElement | null>;
} & ModalDefaults &
	ModalAccessibleName;

function resolveRenderProp(
	prop: ModalRenderProp,
	close: () => void
): ReactNode {
	return typeof prop === 'function' ? prop(close) : prop;
}

/**
 * Open it with `Modal.call(props)`, under a `ModalProvider` mounted inside
 * `UIProvider`: the `components.Modal` defaults of the provider apply to every
 * call, the options of the call being instance props.
 */
export const Modal = createCallable<ModalProps, void>((callProps) => {
	const {
		call,
		title,
		children,
		size,
		height,
		phoneLayout,
		radius,
		className,
		panelClassName,
		backdropClassName,
		headerClassName,
		footerClassName,
		closeButtonClassName,
		unstyled,
		dismissible,
		closeLabel,
		role,
		initialFocusRef,
		returnFocusRef,
		'aria-label': ariaLabel,
	} = useComponentDefaults<typeof callProps>('Modal', callProps);
	const [hasExited, setHasExited] = useState(false);
	const { dismiss, registry } = useGuardedDismiss({
		onDismiss: () => call.end(),
		isEnded: call.ended,
	});

	if (hasExited) return null;

	return (
		<DismissGuardContext.Provider value={registry}>
			<HotkeysDisabler />
			<ModalShell
				isEnded={call.ended}
				onExitComplete={() => setHasExited(true)}
				onDismiss={dismiss}
				title={title}
				size={size}
				height={height}
				phoneLayout={phoneLayout}
				radius={radius}
				className={className}
				panelClassName={panelClassName}
				backdropClassName={backdropClassName}
				headerClassName={headerClassName}
				footerClassName={footerClassName}
				closeButtonClassName={closeButtonClassName}
				unstyled={unstyled}
				dismissible={dismissible}
				closeLabel={closeLabel}
				role={role}
				initialFocusRef={initialFocusRef}
				returnFocusRef={returnFocusRef}
				aria-label={ariaLabel}
			>
				{resolveRenderProp(children, dismiss)}
			</ModalShell>
		</DismissGuardContext.Provider>
	);
}, CALLABLE_RELEASE_DELAY_MS);
