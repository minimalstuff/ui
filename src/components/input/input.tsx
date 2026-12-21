import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { CharacterCountBase } from '#components/character_count/character_count_base';
import { type InputDefaults } from '#components/input/input_defaults';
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
import { useControlledLength } from '#components/shared/use_controlled_length';
import { useFieldIds } from '#components/shared/use_field_ids';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export interface InputProps
	extends ComponentPropsWithRef<'input'>, InputDefaults {
	/** Label above the input. */
	label?: string | ReactNode;
	/** Help text below the field, linked to it with `aria-describedby`. */
	description?: string | ReactNode;
	/** Error message below the input. It marks the field invalid. */
	error?: string;
	/** Shows the character count when `minLength` or `maxLength` is set. */
	showCharCount?: boolean;
	/** Minimum length of the value. */
	minLength?: number;
	/** Maximum length of the value. */
	maxLength?: number;
}

export type { InputDefaults } from '#components/input/input_defaults';

export function Input(inputProps: Readonly<InputProps>) {
	const {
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
	} = useComponentDefaults('Input', inputProps);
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
			slotPrefix="input"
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
				{...slotAttribute('input-field')}
			/>
			{hasCharCount && (
				<CharacterCountBase
					slotName="input-character-count"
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
