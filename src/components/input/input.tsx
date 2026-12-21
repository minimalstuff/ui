import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { CharacterCountBase } from '#components/character_count/character_count_base';
import { type InputDefaults } from '#components/input/input_defaults';
import { InputFrame } from '#components/input/input_frame';
import { getInputPaddingClasses } from '#components/input/input_padding';
import { CONTROL_MIN_HEIGHT } from '#components/shared/control_min_size';
import { Field } from '#components/shared/field';
import {
	BASE_INPUT_STYLES,
	getFieldStateClasses,
} from '#components/shared/field_styles';
import type { IconValue } from '#components/shared/icon_value';
import { joinIds } from '#components/shared/join_ids';
import { getRadiusClass } from '#components/shared/radius';
import { resolveNodeLabelledBy } from '#components/shared/resolve_node_labelled_by';
import { slotAttribute } from '#components/shared/ui_slot';
import { useControlledLength } from '#components/shared/use_controlled_length';
import { useElementWidth } from '#components/shared/use_element_width';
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
	/** A decorative icon at the start of the field, inside its frame: an icon class (for example `i-mdi-magnify`) or an element such as an `<svg>`. It is hidden from screen readers and does not change the name of the field. */
	startIcon?: IconValue;
	/**
	 * Content at the end of the field, inside its frame, for example a
	 * `<Kbd>` that tells the shortcut focusing it. It is inert: clicks go through
	 * to the field, so put no button here. It is not part of the field's
	 * accessible name or description, so screen reader users in forms mode do
	 * not hear it: keep it redundant with the label or the description (a
	 * unit that matters goes in the label), and to have a shortcut announced,
	 * give the field an `aria-keyshortcuts`.
	 */
	end?: ReactNode;
	/** Shows the character count when `minLength` or `maxLength` is set. */
	showCharCount?: boolean;
	/** Minimum length of the value. */
	minLength?: number;
	/** Maximum length of the value. */
	maxLength?: number;
}

export type { InputDefaults } from '#components/input/input_defaults';

function hasContent(node: ReactNode): boolean {
	return (
		node !== undefined &&
		node !== null &&
		typeof node !== 'boolean' &&
		node !== ''
	);
}

export function Input(inputProps: Readonly<InputProps>) {
	const {
		label,
		description,
		error,
		startIcon,
		end,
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
	const { ref: endRef, width: endWidth } = useElementWidth();
	const hasEnd = hasContent(end);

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
			<InputFrame
				startIcon={startIcon}
				end={hasEnd ? end : undefined}
				endRef={endRef}
				endWidth={endWidth}
				isDisabled={props.disabled === true}
				unstyled={unstyled}
			>
				<input
					id={fieldId}
					className={clsx(
						'ms-w-full disabled:ms-opacity-disabled disabled:ms-cursor-not-allowed',
						(startIcon !== undefined || hasEnd) && 'ms-peer',
						!unstyled && [
							BASE_INPUT_STYLES,
							getRadiusClass(radius, 'control'),
							getInputPaddingClasses(startIcon !== undefined, hasEnd),
							'ms-py-2 ms-text-sm',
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
			</InputFrame>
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
