import clsx from 'clsx';
import { type ComponentPropsWithRef } from 'react';

import { RadioOptionRow } from '#components/radio_options/radio_option_row';
import { type RadioOptionsDefaults } from '#components/radio_options/radio_options_defaults';
import { FieldError } from '#components/shared/field_error';
import { FIELD_LABEL_TEXT } from '#components/shared/field_styles';
import { joinIds } from '#components/shared/join_ids';
import { type ChoiceOption } from '#components/shared/option_card_styles';
import { RequiredMark } from '#components/shared/required_mark';
import { slotAttribute } from '#components/shared/ui_slot';
import { useControlledState } from '#components/shared/use_controlled_state';
import { useFieldIds } from '#components/shared/use_field_ids';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type RadioOption = ChoiceOption;

export interface RadioOptionsProps
	extends
		Omit<ComponentPropsWithRef<'fieldset'>, 'onChange'>,
		RadioOptionsDefaults {
	/** The choices: plain strings, or objects with a label, a description, an icon... */
	options: readonly string[] | readonly RadioOption[];
	/** The selected value. Set it with `onChange` to control the group. */
	value?: string;
	/** The value selected at first, when the group is not controlled. */
	defaultValue?: string;
	/** Called with the value of the option the user picks. */
	onChange?: (value: string) => void;
	/** Name shared by the radios; generated when absent. */
	name?: string;
	/** Group label, rendered in the `legend`. Without one, give the group an `aria-label`. */
	label?: string | React.ReactNode;
	/** Error message below the group. */
	error?: string;
	/** Marks the group as required. */
	required?: boolean;
	/**
	 * Set on the `<fieldset>`; option inputs get `${id}-0`, `${id}-1`… An error summary linking to `#id` scrolls to the group; pass `tabIndex={-1}` too if the link must move focus onto it (the group's `aria-describedby` already includes the error).
	 */
	id?: string;
}

export type { RadioOptionsDefaults } from '#components/radio_options/radio_options_defaults';

export function RadioOptions(radioOptionsProps: Readonly<RadioOptionsProps>) {
	const {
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
	} = useComponentDefaults('RadioOptions', radioOptionsProps);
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
			id={groupId}
			className={clsx(
				'ms-scheme ms-font-base ms-m-0 ms-border-0 ms-p-0',
				wrapperClassName
			)}
			role="radiogroup"
			disabled={disabled}
			aria-invalid={error ? true : undefined}
			aria-describedby={joinIds(callerDescribedBy, error && errorId)}
			{...props}
			{...slotAttribute('radio-options')}
		>
			{label && (
				<legend
					className={clsx(FIELD_LABEL_TEXT, 'ms-mb-2')}
					{...slotAttribute('radio-options-legend')}
				>
					{label}
					{required && <RequiredMark slot="radio-options-required" />}
				</legend>
			)}

			<div
				className={clsx(
					orientation === 'horizontal'
						? 'ms-flex ms-flex-row ms-flex-wrap ms-gap-2'
						: 'ms-flex ms-flex-col ms-gap-2'
				)}
				{...slotAttribute('radio-options-list')}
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

			<FieldError
				id={errorId}
				error={error}
				className="ms-mt-2"
				slot="radio-options-error"
			/>
		</fieldset>
	);
}
