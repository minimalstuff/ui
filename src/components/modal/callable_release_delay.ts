/**
 * How long react-call keeps the entry of an ended `Modal` or `ConfirmModal`
 * (it keeps the props of the call and holds a timer meanwhile). It is not an
 * animation duration: the dialog unmounts itself when its own exit transition
 * ends (see `useWatchExit`) and renders nothing after that, so this only has
 * to outlast the exit a theme sets. A theme whose exit lasts longer than this
 * has its dialog cut at this delay.
 */
export const CALLABLE_RELEASE_DELAY_MS = 10_000;
