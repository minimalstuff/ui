import clsx from 'clsx';
import { type CSSProperties } from 'react';

import { slotAttribute } from '#components/shared/ui_slot';

interface ToastTimerBarProps {
	duration: number;
	isRunning: boolean;
	isStyled: boolean;
}

/** @internal decorative countdown of a self-closing toast, not part of the public API. */
export function ToastTimerBar({
	duration,
	isRunning,
	isStyled,
}: Readonly<ToastTimerBarProps>) {
	const style: CSSProperties = {
		animationDuration: `${duration}ms`,
		animationFillMode: 'forwards',
		animationPlayState: isRunning ? 'running' : 'paused',
	};

	return (
		<span
			aria-hidden="true"
			data-ms-toast-timer-bar=""
			data-running={isRunning}
			style={style}
			{...slotAttribute('toaster-timer')}
			className={clsx(
				'ms-toast-timer-bar',
				isStyled &&
					'ms-absolute ms-inset-x-0 ms-bottom-0 ms-h-0.5 ms-origin-left ms-bg-current ms-[opacity:var(--ms-toast-timer-opacity,.4)]'
			)}
		/>
	);
}
