import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { CharacterCount } from '#components/character_count/character_count';
import { CONTROL_MIN_HEIGHT } from '#components/shared/control_min_size';
import { Field } from '#components/shared/field';
import {
	BASE_INPUT_STYLES,
	getFieldStateClasses,
} from '#components/shared/field_styles';
import { joinIds } from '#components/shared/join_ids';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import { resolveNodeLabelledBy } from '#components/shared/resolve_node_labelled_by';
import { useControlledLength } from '#components/shared/use_controlled_length';
import { useFieldIds } from '#components/shared/use_field_ids';

export interface InputProps extends ComponentPropsWithRef<'input'> {
	label?: string | ReactNode;
	description?: string | ReactNode;
	error?: string;
	showCharCount?: boolean;
	minLength?: number;
	maxLength?: number;
	/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	unstyled?: boolean;
	className?: string;
	wrapperClassName?: string;
}

export function Input({
	label,
	description,
	error,
	showCharCount = false,
	minLength,
	maxLength,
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
}: Readonly<InputProps>) {
	const { fieldId, errorId, descriptionId, labelId, characterCountId } =
		useFieldIds(id);
	const { length, trackLength } = useControlledLength(value, defaultValue);

	const hasCharCount =
		showCharCount && (minLength !== undefined || maxLength !== undefined);

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		trackLength(event.target.value);
		onChange?.(event);
	};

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
			<input
				id={fieldId}
				className={clsx(
					'ms-w-full disabled:ms-opacity-disabled disabled:ms-cursor-not-allowed',
					!unstyled && [
						BASE_INPUT_STYLES,
						getRadiusClass(radius, 'control'),
						'ms-px-3 ms-py-2 ms-text-sm',
						CONTROL_MIN_HEIGHT,
					],
					!unstyled && getFieldStateClasses(Boolean(error)),
					className
				)}
				{...(value === undefined ? { defaultValue } : { value })}
				minLength={minLength}
				maxLength={maxLength}
				onChange={handleChange}
				aria-invalid={!!error}
				aria-label={ariaLabel}
				aria-labelledby={resolveNodeLabelledBy(label, labelId, ariaLabel)}
				aria-describedby={joinIds(
					callerDescribedBy,
					Boolean(description) && descriptionId,
					error && errorId,
					hasCharCount && characterCountId
				)}
				{...props}
			/>
			{hasCharCount && (
				<CharacterCount
					id={characterCountId}
					current={length}
					min={minLength}
					max={maxLength}
					showMin={minLength !== undefined}
					showMax={maxLength !== undefined}
				/>
			)}
		</Field>
	);
}
