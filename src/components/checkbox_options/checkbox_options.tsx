import clsx from 'clsx';
import { type ComponentPropsWithRef } from 'react';

import { CheckboxOptionRow } from '#components/checkbox_options/checkbox_option_row';
import { FieldError } from '#components/shared/field_error';
import { FIELD_LABEL_TEXT } from '#components/shared/field_styles';
import { joinIds } from '#components/shared/join_ids';
import { type ChoiceOption } from '#components/shared/option_card_styles';
import { type Radius } from '#components/shared/radius';
import { RequiredMark } from '#components/shared/required_mark';
import { useControlledState } from '#components/shared/use_controlled_state';
import { useFieldIds } from '#components/shared/use_field_ids';
import { useLabels } from '#components/ui_provider/use_labels';

export type CheckboxOption = ChoiceOption;

export interface CheckboxOptionsProps extends Omit<
	ComponentPropsWithRef<'fieldset'>,
	'onChange'
> {
	options: readonly string[] | readonly CheckboxOption[];
	orientation?: 'vertical' | 'horizontal';
	values?: readonly string[];
	defaultValues?: readonly string[];
	onChange?: (values: readonly string[]) => void;
	name?: string;
	label?: string | React.ReactNode;
	error?: string;
	required?: boolean;
	requiredLabel?: string;
	radius?: Radius;
	unstyled?: boolean;
	className?: string;
	wrapperClassName?: string;
	/**
	 * Set on the `<fieldset>`; option inputs get `${id}-0`, `${id}-1`… An error summary linking to `#id` scrolls to the group; pass `tabIndex={-1}` too if the link must move focus onto it (the group's `aria-describedby` already includes the error).
	 */
	id?: string;
}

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

export function CheckboxOptions({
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
	radius = 'lg',
	unstyled = false,
	className,
	wrapperClassName,
	id,
	'aria-describedby': callerDescribedBy,
	...props
}: Readonly<CheckboxOptionsProps>) {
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
			className={clsx('m-0 border-0 p-0', wrapperClassName)}
			disabled={disabled}
			aria-describedby={joinIds(callerDescribedBy, error && errorId)}
			{...props}
		>
			{label && (
				<legend className={clsx(FIELD_LABEL_TEXT, 'mb-2')}>
					{label}
					{required && (
						<>
							<RequiredMark />
							<span className="sr-only">{` (${requiredLabel ?? labels.required})`}</span>
						</>
					)}
				</legend>
			)}

			<div
				className={clsx(
					orientation === 'horizontal'
						? 'flex flex-row flex-wrap gap-2'
						: 'flex flex-col gap-2'
				)}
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

			<FieldError id={errorId} error={error} className="mt-2" />
		</fieldset>
	);
}
