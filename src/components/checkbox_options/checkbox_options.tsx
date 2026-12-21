import clsx from 'clsx';
import { type ComponentPropsWithRef } from 'react';

import { CheckboxOptionRow } from '#components/checkbox_options/checkbox_option_row';
import { type CheckboxOptionsDefaults } from '#components/checkbox_options/checkbox_options_defaults';
import { FieldError } from '#components/shared/field_error';
import { FIELD_LABEL_TEXT } from '#components/shared/field_styles';
import { joinIds } from '#components/shared/join_ids';
import { type ChoiceOption } from '#components/shared/option_card_styles';
import { RequiredMark } from '#components/shared/required_mark';
import { slotAttribute } from '#components/shared/ui_slot';
import { useControlledState } from '#components/shared/use_controlled_state';
import { useFieldIds } from '#components/shared/use_field_ids';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { useLabels } from '#components/ui_provider/use_labels';

export type CheckboxOption = ChoiceOption;

export interface CheckboxOptionsProps
	extends
		Omit<ComponentPropsWithRef<'fieldset'>, 'onChange'>,
		CheckboxOptionsDefaults {
	/** The choices: plain strings, or objects with a label, a description, an icon... */
	options: readonly string[] | readonly CheckboxOption[];
	/** The selected values, in option order. Set it with `onChange` to control the group. */
	values?: readonly string[];
	/** The values selected at first, when the group is not controlled. */
	defaultValues?: readonly string[];
	/** Called with the selected values, in option order, when one is toggled. */
	onChange?: (values: readonly string[]) => void;
	/** Name shared by the checkboxes; generated when absent. */
	name?: string;
	/** Group label, rendered in the `legend`. Without one, give the group an `aria-label`. */
	label?: string | React.ReactNode;
	/** Error message below the group. */
	error?: string;
	/** Marks the group as required. */
	required?: boolean;
	/** Text announced after the legend when `required` is set. Absent, the one of `UIProvider` labels. */
	requiredLabel?: string;
	/**
	 * Set on the `<fieldset>`; option inputs get `${id}-0`, `${id}-1`… An error summary linking to `#id` scrolls to the group; pass `tabIndex={-1}` too if the link must move focus onto it (the group's `aria-describedby` already includes the error).
	 */
	id?: string;
}

export type { CheckboxOptionsDefaults } from '#components/checkbox_options/checkbox_options_defaults';

/**
 * Toggles `optionValue` in `selectedValues` and reorders the result to match
 * `normalizedOptions`'s order, so the emitted array reflects option order
 * rather than click order.
 */
function toggleOptionValue(
	normalizedOptions: readonly CheckboxOption[],
	selectedValues: readonly string[],
	optionValue: string
): readonly string[] {
	const nextSelectedValues = selectedValues.includes(optionValue)
		? selectedValues.filter((value) => value !== optionValue)
		: [...selectedValues, optionValue];

	return normalizedOptions
		.map((option) => option.value)
		.filter((value) => nextSelectedValues.includes(value));
}

export function CheckboxOptions(
	checkboxOptionsProps: Readonly<CheckboxOptionsProps>
) {
	const {
		options,
		orientation = 'vertical',
		values,
		defaultValues,
		onChange,
		name: nameProp,
		label,
		error,
		required,
		requiredLabel,
		disabled,
		radius,
		unstyled = false,
		className,
		wrapperClassName,
		id,
		'aria-describedby': callerDescribedBy,
		...props
	} = useComponentDefaults('CheckboxOptions', checkboxOptionsProps);
	const labels = useLabels();
	const { fieldId: groupId, errorId } = useFieldIds(id);
	const name = nameProp ?? groupId;

	const [selectedValues, setSelectedValues] = useControlledState(
		values,
		defaultValues ?? []
	);

	const normalizedOptions: CheckboxOption[] = options.map((opt) =>
		typeof opt === 'string' ? { value: opt, label: opt } : opt
	);

	const handleToggle = (optionValue: string) => {
		const nextValues = toggleOptionValue(
			normalizedOptions,
			selectedValues,
			optionValue
		);
		setSelectedValues(nextValues);
		onChange?.(nextValues);
	};

	return (
		<fieldset
			id={groupId}
			className={clsx(
				'ms-scheme ms-font-base ms-m-0 ms-border-0 ms-p-0',
				wrapperClassName
			)}
			disabled={disabled}
			aria-describedby={joinIds(callerDescribedBy, error && errorId)}
			{...props}
			{...slotAttribute('checkbox-options')}
		>
			{label && (
				<legend
					className={clsx(FIELD_LABEL_TEXT, 'ms-mb-2')}
					{...slotAttribute('checkbox-options-legend')}
				>
					{label}
					{required && (
						<>
							<RequiredMark slot="checkbox-options-required" />
							<span className="ms-sr-only">{` (${requiredLabel ?? labels.required})`}</span>
						</>
					)}
				</legend>
			)}

			<div
				className={clsx(
					orientation === 'horizontal'
						? 'ms-flex ms-flex-row ms-flex-wrap ms-gap-2'
						: 'ms-flex ms-flex-col ms-gap-2'
				)}
				{...slotAttribute('checkbox-options-list')}
			>
				{normalizedOptions.map((option, index) => (
					<CheckboxOptionRow
						key={option.value}
						option={option}
						optionId={`${groupId}-${index}`}
						descriptionId={`${groupId}-${index}-desc`}
						name={name}
						orientation={orientation}
						isSelected={selectedValues.includes(option.value)}
						isDisabled={disabled === true || option.disabled === true}
						error={error}
						radius={radius}
						unstyled={unstyled}
						className={className}
						onToggle={handleToggle}
					/>
				))}
			</div>

			<FieldError
				id={errorId}
				error={error}
				className="ms-mt-2"
				slot="checkbox-options-error"
			/>
		</fieldset>
	);
}
