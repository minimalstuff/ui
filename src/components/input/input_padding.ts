import clsx from 'clsx';

const START_PADDING_CLASSES = 'ms-pl-9';
const NO_START_PADDING_CLASSES = 'ms-pl-3';
const END_PADDING_CLASSES =
	'ms-pr-[calc(calc(var(--ms-spacing)_*_4)_+_var(--ms-input-end-width,0px))]';
const NO_END_PADDING_CLASSES = 'ms-pr-3';

/** The horizontal padding of the field: room for the icon and for the end content when there are some. */
export function getInputPaddingClasses(
	hasStartIcon: boolean,
	hasEnd: boolean
): string {
	if (!hasStartIcon && !hasEnd) return 'ms-px-3';
	return clsx(
		hasStartIcon ? START_PADDING_CLASSES : NO_START_PADDING_CLASSES,
		hasEnd ? END_PADDING_CLASSES : NO_END_PADDING_CLASSES
	);
}
