import clsx from 'clsx';
import { type ComponentPropsWithRef } from 'react';

import { RadioOptionRow } from '#components/radio_options/radio_option_row';
import { FieldError } from '#components/shared/field_error';
import { FIELD_LABEL_TEXT } from '#components/shared/field_styles';
import { joinIds } from '#components/shared/join_ids';
import { type ChoiceOption } from '#components/shared/option_card_styles';
import { type Radius } from '#components/shared/radius';
import { RequiredMark } from '#components/shared/required_mark';
import { useControlledState } from '#components/shared/use_controlled_state';
import { useFieldIds } from '#components/shared/use_field_ids';

export type RadioOption = ChoiceOption;

export interface RadioOptionsProps extends Omit<
	ComponentPropsWithRef<'fieldset'>,
	'onChange'
> {
	options: readonly string[] | readonly RadioOption[];
	orientation?: 'vertical' | 'horizontal';
	value?: string;
	defaultValue?: string;
	onChange?: (value: string) => void;
	name?: string;
	label?: string | React.ReactNode;
	error?: string;
	required?: boolean;
	/** Corner radius. Absent, it reads the `panel` family (`--ms-radius-panel`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	unstyled?: boolean;
	className?: string;
	wrapperClassName?: string;
	id?: string;
}

export function RadioOptions({
	options,
	orientation = 'vertical',
	value,
	defaultValue,
	onChange,
	name: nameProp,
	label,
	error,
	required,
	disabled,
	radius,
	unstyled = false,
	className,
	wrapperClassName,
	id,
	'aria-describedby': callerDescribedBy,
	...props
}: Readonly<RadioOptionsProps>) {
	const { fieldId: groupId, errorId } = useFieldIds(id);
	const name = nameProp ?? groupId;

	const [selectedValue, setSelectedValue] = useControlledState(
		value,
		defaultValue ?? ''
	);

	const normalizedOptions: RadioOption[] = options.map((opt) =>
		typeof opt === 'string' ? { value: opt, label: opt } : opt
	);

	const handleChange = (optionValue: string) => {
		setSelectedValue(optionValue);
		onChange?.(optionValue);
	};

	return (
		<fieldset
			className={clsx(
				'ms-scheme ms-font-base ms-m-0 ms-border-0 ms-p-0',
				wrapperClassName
			)}
			role="radiogroup"
			disabled={disabled}
			aria-invalid={error ? true : undefined}
			aria-describedby={joinIds(callerDescribedBy, error && errorId)}
			{...props}
		>
			{label && (
				<legend className={clsx(FIELD_LABEL_TEXT, 'ms-mb-2')}>
					{label}
					{required && <RequiredMark />}
				</legend>
			)}

			<div
				className={clsx(
					orientation === 'horizontal'
						? 'ms-flex ms-flex-row ms-gap-2'
						: 'ms-flex ms-flex-col ms-gap-2'
				)}
			>
				{normalizedOptions.map((option, index) => (
					<RadioOptionRow
						key={option.value}
						option={option}
						optionId={`${groupId}-${index}`}
						descriptionId={`${groupId}-${index}-desc`}
						name={name}
						orientation={orientation}
						isSelected={selectedValue === option.value}
						isDisabled={disabled === true || option.disabled === true}
						isFirstOption={index === 0}
						required={required}
						error={error}
						radius={radius}
						unstyled={unstyled}
						className={className}
						onSelect={handleChange}
					/>
				))}
			</div>

			<FieldError id={errorId} error={error} className="ms-mt-2" />
		</fieldset>
	);
}
