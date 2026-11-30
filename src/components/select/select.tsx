import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { CONTROL_MIN_HEIGHT } from '#components/shared/control_min_size';
import { Field } from '#components/shared/field';
import {
	BASE_INPUT_STYLES,
	getFieldStateClasses,
} from '#components/shared/field_styles';
import { joinIds } from '#components/shared/join_ids';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import { resolveNodeLabelledBy } from '#components/shared/resolve_node_labelled_by';
import { useFieldIds } from '#components/shared/use_field_ids';

export interface SelectOption {
	value: string;
	label: string;
}

export interface SelectProps extends Omit<
	ComponentPropsWithRef<'select'>,
	'children'
> {
	options: readonly SelectOption[];
	label?: string | ReactNode;
	description?: string | ReactNode;
	error?: string;
	placeholder?: string;
	/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	unstyled?: boolean;
	className?: string;
	wrapperClassName?: string;
}

export function Select({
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
}: Readonly<SelectProps>) {
	const { fieldId, errorId, descriptionId, labelId } = useFieldIds(id);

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
		>
			<select
				id={fieldId}
				className={clsx(
					'ms-w-full disabled:ms-opacity-disabled disabled:ms-cursor-not-allowed',
					!unstyled && [
						BASE_INPUT_STYLES,
						getRadiusClass(radius, 'control'),
						CONTROL_MIN_HEIGHT,
						'ms-pl-3 ms-pr-8 ms-py-2 ms-text-sm ms-appearance-none ms-bg-[length:1rem_1rem] ms-bg-[position:right_0.5rem_center] ms-bg-no-repeat',
						'ms-bg-[url("data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 20 20%27%3e%3cpath stroke=%27%236b7280%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%271.5%27 d=%27M6 8l4 4 4-4%27/%3e%3c/svg%3e")]',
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
			>
				{placeholder !== undefined && <option value="">{placeholder}</option>}
				{options.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
		</Field>
	);
}
