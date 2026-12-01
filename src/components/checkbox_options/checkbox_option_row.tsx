import clsx from 'clsx';

import { type CheckboxOption } from '#components/checkbox_options/checkbox_options';
import { CheckmarkIcon } from '#components/shared/checkmark_icon';
import { optionIndicatorBorderClasses } from '#components/shared/option_card_styles';
import { OptionRow } from '#components/shared/option_row';
import { type Radius } from '#components/shared/radius';
import { SELECTED_FILL } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';

interface CheckboxOptionRowProps {
	option: CheckboxOption;
	optionId: string;
	descriptionId: string;
	name: string;
	orientation: 'vertical' | 'horizontal';
	isSelected: boolean;
	isDisabled: boolean;
	error: string | undefined;
	radius: Radius | undefined;
	unstyled: boolean;
	className: string | undefined;
	onToggle: (value: string) => void;
}

/** One option row inside `CheckboxOptions`. Not exported: rendering it standalone makes no sense outside that group. */
export function CheckboxOptionRow({
	option,
	optionId,
	descriptionId,
	name,
	orientation,
	isSelected,
	isDisabled,
	error,
	radius,
	unstyled,
	className,
	onToggle,
}: Readonly<CheckboxOptionRowProps>) {
	const isError = Boolean(error);

	return (
		<OptionRow
			slotPrefix="checkbox-options"
			item={option}
			htmlFor={optionId}
			descriptionId={descriptionId}
			orientation={orientation}
			isSelected={isSelected}
			isDisabled={isDisabled}
			isError={isError}
			radius={radius}
			unstyled={unstyled}
			className={className}
			control={
				<input
					type="checkbox"
					id={optionId}
					name={name}
					value={option.value}
					checked={isSelected}
					onChange={() => onToggle(option.value)}
					disabled={isDisabled}
					aria-invalid={error ? true : undefined}
					aria-describedby={option.description ? descriptionId : undefined}
					className="ms-sr-only"
				/>
			}
			indicator={
				<span
					className={clsx(
						'ms-mt-0.5 ms-flex ms-h-4 ms-w-4 ms-shrink-0 ms-items-center ms-justify-center ms-border-thick ms-transition-colors ms-duration-fast',
						'ms-rounded-selector',
						optionIndicatorBorderClasses({ isSelected, isError }),
						isSelected && (isError ? 'ms-bg-danger' : SELECTED_FILL)
					)}
					aria-hidden
					{...slotAttribute('checkbox-options-option-indicator')}
				>
					{isSelected && <CheckmarkIcon slot="checkbox-options-option-check" />}
				</span>
			}
		/>
	);
}
