import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { SelectChevronFrame } from '#components/select/select_chevron_frame';
import { type SelectDefaults } from '#components/select/select_defaults';
import { CONTROL_MIN_HEIGHT } from '#components/shared/control_min_size';
import { Field } from '#components/shared/field';
import {
	BASE_INPUT_STYLES,
	getFieldStateClasses,
} from '#components/shared/field_styles';
import { joinIds } from '#components/shared/join_ids';
import { getRadiusClass } from '#components/shared/radius';
import { resolveNodeLabelledBy } from '#components/shared/resolve_node_labelled_by';
import { slotAttribute } from '#components/shared/ui_slot';
import { useFieldIds } from '#components/shared/use_field_ids';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export interface SelectOption {
	value: string;
	label: string;
}

export interface SelectProps
	extends Omit<ComponentPropsWithRef<'select'>, 'children'>, SelectDefaults {
	options: readonly SelectOption[];
	label?: string | ReactNode;
	description?: string | ReactNode;
	error?: string;
	placeholder?: string;
}

export type { SelectDefaults } from '#components/select/select_defaults';

export function Select(selectProps: Readonly<SelectProps>) {
	const {
		options,
		label,
		description,
		error,
		placeholder,
		radius,
		unstyled = false,
		className,
		wrapperClassName,
		value,
		defaultValue,
		onChange,
		id,
		'aria-describedby': callerDescribedBy,
		'aria-label': ariaLabel,
		...props
	} = useComponentDefaults('Select', selectProps);
	const { fieldId, errorId, descriptionId, labelId } = useFieldIds(id);

	const selectElement = (
		<select
			id={fieldId}
			className={clsx(
				'ms-w-full disabled:ms-opacity-disabled disabled:ms-cursor-not-allowed',
				!unstyled && [
					'ms-peer',
					BASE_INPUT_STYLES,
					getRadiusClass(radius, 'control'),
					CONTROL_MIN_HEIGHT,
					'ms-ps-3 ms-pe-8 ms-py-2 ms-text-sm ms-appearance-none',
				],
				!unstyled && getFieldStateClasses(Boolean(error)),
				className
			)}
			{...(value === undefined ? { defaultValue } : { value })}
			onChange={onChange}
			aria-invalid={!!error}
			aria-label={ariaLabel}
			aria-labelledby={resolveNodeLabelledBy(label, labelId, ariaLabel)}
			aria-describedby={joinIds(
				callerDescribedBy,
				Boolean(description) && descriptionId,
				error && errorId
			)}
			{...props}
			{...slotAttribute('select-field')}
		>
			{placeholder !== undefined && <option value="">{placeholder}</option>}
			{options.map((option) => (
				<option key={option.value} value={option.value}>
					{option.label}
				</option>
			))}
		</select>
	);

	return (
		<Field
			fieldId={fieldId}
			errorId={errorId}
			descriptionId={descriptionId}
			label={label}
			description={description}
			error={error}
			required={props.required}
			wrapperClassName={wrapperClassName}
			slotPrefix="select"
		>
			{unstyled ? (
				selectElement
			) : (
				<SelectChevronFrame>{selectElement}</SelectChevronFrame>
			)}
		</Field>
	);
}
