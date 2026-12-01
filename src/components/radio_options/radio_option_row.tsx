import clsx from 'clsx';

import { type RadioOption } from '#components/radio_options/radio_options';
import { optionIndicatorBorderClasses } from '#components/shared/option_card_styles';
import { OptionRow } from '#components/shared/option_row';
import { type Radius } from '#components/shared/radius';
import { SELECTED_FILL } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';

interface RadioOptionRowProps {
	option: RadioOption;
	optionId: string;
	descriptionId: string;
	name: string;
	orientation: 'vertical' | 'horizontal';
	isSelected: boolean;
	isDisabled: boolean;
	isFirstOption: boolean;
	required: boolean | undefined;
	error: string | undefined;
	radius: Radius | undefined;
	unstyled: boolean;
	className: string | undefined;
	onSelect: (value: string) => void;
}

/** One option row inside `RadioOptions`. Not exported: rendering it standalone makes no sense outside that group. */
export function RadioOptionRow({
	option,
	optionId,
	descriptionId,
	name,
	orientation,
	isSelected,
	isDisabled,
	isFirstOption,
	required,
	error,
	radius,
	unstyled,
	className,
	onSelect,
}: Readonly<RadioOptionRowProps>) {
	const isError = Boolean(error);

	return (
		<OptionRow
			slotPrefix="radio-options"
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
					type="radio"
					id={optionId}
					name={name}
					value={option.value}
					checked={isSelected}
					onChange={() => onSelect(option.value)}
					disabled={isDisabled}
					required={required && isFirstOption}
					aria-describedby={option.description ? descriptionId : undefined}
					className="ms-sr-only"
				/>
			}
			indicator={
				<span
					className={clsx(
						'ms-mt-0.5 ms-flex ms-h-4 ms-w-4 ms-shrink-0 ms-items-center ms-justify-center ms-rounded-pill ms-border-thick ms-transition-colors ms-duration-fast',
						optionIndicatorBorderClasses({ isSelected, isError })
					)}
					aria-hidden
					{...slotAttribute('radio-options-option-indicator')}
				>
					{isSelected && (
						<span
							className={clsx(
								'ms-h-2 ms-w-2 ms-rounded-pill',
								error ? 'ms-bg-danger' : SELECTED_FILL
							)}
							{...slotAttribute('radio-options-option-dot')}
						/>
					)}
				</span>
			}
		/>
	);
}
