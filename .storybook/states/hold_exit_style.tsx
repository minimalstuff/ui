const HOLD_EXIT_KEYFRAMES_NAME = 'ms-hold-exit';
const HOLD_EXIT_DURATION_SECONDS = 600;

type HoldExitStyleProps = {
	selector: string;
};

/** Keeps the elements matching `selector` on screen while they exit: no transition, and an endless no-op animation the style check only pauses. */
export function HoldExitStyle({ selector }: Readonly<HoldExitStyleProps>) {
	const keyframes = `@keyframes ${HOLD_EXIT_KEYFRAMES_NAME}{from{outline-width:0}to{outline-width:0}}`;
	const rule = `${selector}{transition:none !important;animation:${HOLD_EXIT_KEYFRAMES_NAME} ${HOLD_EXIT_DURATION_SECONDS}s linear infinite !important}`;

	return <style>{`${keyframes}${rule}`}</style>;
}
