import clsx from 'clsx';

import { slotAttribute } from '#components/shared/ui_slot';
import { type SpinnerShape } from '#components/spinner/spinner_defaults';

type SpinnerIconProps = {
	shape: SpinnerShape;
	className: string;
};

export function SpinnerIcon({ shape, className }: Readonly<SpinnerIconProps>) {
	if (shape === 'ring') {
		return (
			<span
				className={clsx('ms-icon-spinner-ring ms-spinner-ring', className)}
				aria-hidden="true"
				{...slotAttribute('spinner-icon')}
			/>
		);
	}

	return (
		<>
			<span
				className={clsx('ms-icon-loading-dots ms-spinner-animated', className)}
				aria-hidden="true"
				{...slotAttribute('spinner-icon')}
			/>
			<span
				className={clsx('ms-icon-loading ms-spinner-static', className)}
				aria-hidden="true"
				{...slotAttribute('spinner-icon')}
			/>
		</>
	);
}
