import clsx from 'clsx';
import { useEffect, useMemo, useRef, type ComponentPropsWithRef } from 'react';

import { type CheckboxDefaults } from '#components/checkbox/checkbox_defaults';
import { CheckmarkIcon } from '#components/shared/checkmark_icon';
import { DashIcon } from '#components/shared/dash_icon';
import { FieldDescription } from '#components/shared/field_description';
import { FieldError } from '#components/shared/field_error';
import {
	FIELD_DESCRIPTION_TEXT,
	FIELD_ERROR_BORDER,
	FIELD_LABEL_TEXT,
} from '#components/shared/field_styles';
import {
	CONTROL_FOCUS_RING,
	CONTROL_FOCUS_RING_COLOR,
	CONTROL_FOCUS_RING_ERROR_COLOR,
} from '#components/shared/focus_styles';
import { joinIds } from '#components/shared/join_ids';
import { optionCardClasses } from '#components/shared/option_card_styles';
import { getRadiusClass } from '#components/shared/radius';
import { RequiredMark } from '#components/shared/required_mark';
import {
	CONTROL_BG,
	CONTROL_BORDER,
	SELECTED_FILL,
} from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { useControlledState } from '#components/shared/use_controlled_state';
import { useFieldIds } from '#components/shared/use_field_ids';
import { useWarnUnnamedInput } from '#components/shared/use_warn_unnamed';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { mergeRefs } from '#lib/merge_refs';

/**
 * Renders a `Checkbox` label's text content: a string label picks up
 * `labelTextClassName` for its selected/error colours, while a `ReactNode`
 * label is rendered as-is. Shared by both `variant`s so the branching lives
 * in one place.
 */
function renderLabelContent(
	label: React.ReactNode | undefined,
	labelTextClassName: string,
	isRequired: boolean
): React.ReactNode {
	if (label === undefined) return null;

	if (typeof label === 'string') {
		return (
			<span
				className={labelTextClassName}
				{...slotAttribute('checkbox-label-text')}
			>
				{label}
				{isRequired && <RequiredMark slot="checkbox-required" />}
			</span>
		);
	}

	return (
		<>
			{label}
			{isRequired && <RequiredMark slot="checkbox-required" />}
		</>
	);
}

const UNLABELLED_INPUT_BASE_CLASSES =
	'ms-absolute ms-m-0 ms-appearance-none ms-opacity-0';

/**
 * Input classes: visually hidden next to a label, otherwise transparent and
 * stretched over its visual box (24x24 target) or over the whole card.
 */
function getInputClassName(options: {
	hasLabel: boolean;
	isCardVariant: boolean;
	isDisabled: boolean;
}): string {
	const { hasLabel, isCardVariant, isDisabled } = options;

	if (hasLabel) return 'ms-sr-only';

	return clsx(
		UNLABELLED_INPUT_BASE_CLASSES,
		isCardVariant
			? 'ms-inset-0 ms-h-full ms-w-full'
			: '-ms-inset-0.5 ms-h-6 ms-w-6',
		isDisabled ? 'ms-cursor-not-allowed' : 'ms-cursor-pointer'
	);
}

/** A `label` when the control has one, a plain `div` otherwise so the input gets no empty extra label. */
function ControlRow({
	htmlFor,
	className,
	children,
}: Readonly<{
	htmlFor: string | undefined;
	className: string;
	children: React.ReactNode;
}>) {
	if (htmlFor === undefined) {
		return (
			<div className={className} {...slotAttribute('checkbox-row')}>
				{children}
			</div>
		);
	}

	return (
		<label
			htmlFor={htmlFor}
			className={className}
			{...slotAttribute('checkbox-row')}
		>
			{children}
		</label>
	);
}

export interface CheckboxProps
	extends
		Omit<ComponentPropsWithRef<'input'>, 'type' | 'className'>,
		CheckboxDefaults {
	/** Label next to the box. Without one, give the input an `aria-label`. */
	label?: string | React.ReactNode;
	/** Shows a dash instead of the checkmark and exposes the mixed state to assistive technology. */
	indeterminate?: boolean;
	/** Helper text below the label. */
	description?: string | React.ReactNode;
	/** Error message below the checkbox. It marks the input invalid. */
	error?: string;
}

export type { CheckboxDefaults } from '#components/checkbox/checkbox_defaults';

export function Checkbox(checkboxProps: Readonly<CheckboxProps>) {
	const {
		label,
		indeterminate = false,
		description,
		error,
		radius,
		unstyled = false,
		fullWidth = false,
		variant = 'inline',
		className,
		wrapperClassName,
		checked,
		defaultChecked = false,
		onChange,
		id,
		'aria-describedby': callerDescribedBy,
		'aria-label': ariaLabel,
		'aria-labelledby': ariaLabelledBy,
		ref,
		...props
	} = useComponentDefaults('Checkbox', checkboxProps);
	const { fieldId: checkboxId, errorId, descriptionId } = useFieldIds(id);
	const [isChecked, setIsChecked] = useControlledState(checked, defaultChecked);
	const inputRef = useRef<HTMLInputElement>(null);
	const isCardVariant = variant === 'card';
	const hasLabel = Boolean(label);
	const isFilled = isChecked || indeterminate;
	const describedBy = joinIds(
		callerDescribedBy,
		Boolean(description) && descriptionId,
		error && errorId
	);

	useWarnUnnamedInput(
		'Checkbox',
		inputRef,
		Boolean(label) ||
			Boolean(ariaLabel?.trim()) ||
			Boolean(ariaLabelledBy?.trim())
	);

	const mergedInputRef = useMemo(() => mergeRefs(inputRef, ref), [ref]);

	useEffect(() => {
		if (!inputRef.current) return;
		inputRef.current.indeterminate = indeterminate;
	});

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		event.target.indeterminate = indeterminate;
		setIsChecked(event.target.checked);
		onChange?.(event);
	};

	const labelClassName = isCardVariant
		? optionCardClasses({
				isSelected: isFilled,
				isError: Boolean(error),
				isDisabled: props.disabled === true,
				radius,
				radiusFamily: 'selector',
				unstyled,
			})
		: clsx(
				'ms-flex ms-items-start ms-gap-3',
				props.disabled
					? 'ms-cursor-not-allowed ms-opacity-disabled'
					: 'ms-cursor-pointer'
			);

	const labelTextClassName = isCardVariant
		? clsx(
				'ms-select-none ms-text-sm ms-font-medium',
				isFilled
					? error
						? 'ms-text-danger-ink'
						: 'ms-text-selected-ink'
					: 'ms-text-ink-muted'
			)
		: clsx(FIELD_LABEL_TEXT, 'ms-select-none');

	const checkboxWrapperClassName = clsx(
		'ms-shrink-0',
		(hasLabel || !isCardVariant) && 'ms-relative',
		getRadiusClass(radius, 'selector'),
		!isCardVariant && [
			CONTROL_FOCUS_RING,
			error ? CONTROL_FOCUS_RING_ERROR_COLOR : CONTROL_FOCUS_RING_COLOR,
		]
	);

	const labelContent = renderLabelContent(
		label,
		labelTextClassName,
		props.required === true
	);

	return (
		<div
			className={clsx(
				!unstyled && 'ms-scheme ms-font-base',
				fullWidth ? 'ms-w-full' : 'ms-w-fit',
				wrapperClassName
			)}
			{...slotAttribute('checkbox')}
		>
			<ControlRow
				htmlFor={hasLabel ? checkboxId : undefined}
				className={labelClassName}
			>
				<span
					className={checkboxWrapperClassName}
					{...slotAttribute('checkbox-frame')}
				>
					<input
						type="checkbox"
						ref={mergedInputRef}
						id={checkboxId}
						className={getInputClassName({
							hasLabel,
							isCardVariant,
							isDisabled: props.disabled === true,
						})}
						checked={isChecked}
						onChange={handleChange}
						aria-invalid={!!error}
						aria-describedby={describedBy}
						aria-label={ariaLabel}
						aria-labelledby={ariaLabelledBy}
						{...props}
						{...slotAttribute('checkbox-input')}
					/>
					<span
						{...slotAttribute('checkbox-box')}
						className={clsx(
							'ms-flex ms-h-5 ms-w-5 ms-items-center ms-justify-center ms-transition-all ms-duration-normal',
							!unstyled && [
								getRadiusClass(radius, 'selector'),
								'ms-border-thick',
								error
									? FIELD_ERROR_BORDER
									: isFilled
										? 'ms-border-selected'
										: CONTROL_BORDER,
								isFilled ? SELECTED_FILL : CONTROL_BG,
							],
							className
						)}
						aria-hidden
					>
						{indeterminate ? (
							<DashIcon slot="checkbox-icon" />
						) : (
							isChecked && <CheckmarkIcon slot="checkbox-icon" />
						)}
					</span>
				</span>
				{isCardVariant ? (
					<span className="ms-flex ms-min-w-0 ms-flex-col">
						{labelContent}
						{description && (
							<span
								id={descriptionId}
								className={clsx(FIELD_DESCRIPTION_TEXT, 'ms-mt-0.5')}
								aria-hidden="true"
								{...slotAttribute('checkbox-description')}
							>
								{description}
							</span>
						)}
					</span>
				) : (
					labelContent
				)}
			</ControlRow>
			{!isCardVariant && (
				<FieldDescription
					id={descriptionId}
					description={description}
					className="ms-mt-1 ms-ml-8"
					slot="checkbox-description"
				/>
			)}
			<FieldError
				id={errorId}
				error={error}
				className={isCardVariant ? 'ms-mt-1' : 'ms-mt-1 ms-ml-8'}
				slot="checkbox-error"
			/>
		</div>
	);
}
