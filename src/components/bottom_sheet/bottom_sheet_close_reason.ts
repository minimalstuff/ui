/**
 * How the user closed a `BottomSheet`: `escape` (the Escape key or
 * `dismissTopmostModal`), `backdrop`, `close-button`, `handle` (a tap on the
 * handle, or its activation by assistive technology) or `drag` (a drag past the
 * threshold, from the handle, the header or the body).
 */
export type BottomSheetCloseReason =
	| 'escape'
	| 'backdrop'
	| 'close-button'
	| 'handle'
	| 'drag';
