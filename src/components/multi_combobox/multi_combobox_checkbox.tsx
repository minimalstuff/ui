import clsx from 'clsx';

import { getRadiusClass, type Radius } from '#components/shared/radius';
import {
	CONTROL_BG,
	CONTROL_BORDER,
	SELECTED_FILL,
} from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';

type MultiComboboxCheckboxProps = {
	isSelected: boolean;
	unstyled: boolean;
	radius: Radius | undefined;
};

export function MultiComboboxCheckbox({
	isSelected,
	unstyled,
	radius,
}: Readonly<MultiComboboxCheckboxProps>) {
	return (
		<span
			aria-hidden
			className={clsx(
				'ms-flex ms-h-4 ms-w-4 ms-shrink-0 ms-items-center ms-justify-center',
				!unstyled && [
					'ms-border-thick',
					getRadiusClass(radius, 'selector'),
					isSelected
						? clsx('ms-border-selected', SELECTED_FILL)
						: clsx(CONTROL_BORDER, CONTROL_BG),
				]
			)}
			{...slotAttribute('multi-combobox-option-checkbox')}
		>
			{isSelected && (
				<svg
					className="ms-h-3 ms-w-3 ms-text-on-selected"
					viewBox="0 0 12 12"
					fill="none"
					stroke="currentColor"
					strokeWidth="2.5"
					strokeLinecap="round"
					strokeLinejoin="round"
					{...slotAttribute('multi-combobox-option-check')}
				>
					<polyline points="2 6 5 9 10 3" />
				</svg>
			)}
		</span>
	);
}
