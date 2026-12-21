import clsx from 'clsx';
import {
	type ComponentPropsWithRef,
	type ReactNode,
	useMemo,
	useRef,
} from 'react';

import { FieldDescription } from '#components/shared/field_description';
import { FieldError } from '#components/shared/field_error';
import { FIELD_LABEL_TEXT } from '#components/shared/field_styles';
import {
	CONTROL_FOCUS_RING,
	CONTROL_FOCUS_RING_COLOR,
} from '#components/shared/focus_styles';
import { joinIds } from '#components/shared/join_ids';
import { RequiredMark } from '#components/shared/required_mark';
import { SELECTED_FILL } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { useControlledState } from '#components/shared/use_controlled_state';
import { useFieldIds } from '#components/shared/use_field_ids';
import { useWarnUnnamedInput } from '#components/shared/use_warn_unnamed';
import { type SwitchDefaults } from '#components/switch/switch_defaults';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { mergeRefs } from '#lib/merge_refs';

const UNLABELLED_INPUT_CLASSES =
	'ms-absolute -ms-inset-0.5 ms-m-0 ms-h-6 ms-w-11 ms-appearance-none ms-opacity-0';

/** Input classes: visually hidden next to a label, otherwise transparent and stretched over the track (44x24 target). */
function getInputClassName(hasLabel: boolean, isDisabled: boolean): string {
	if (hasLabel) return 'ms-sr-only';

	return clsx(
		UNLABELLED_INPUT_CLASSES,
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
	children: ReactNode;
}>) {
	if (htmlFor === undefined) {
		return (
			<div className={className} {...slotAttribute('switch-row')}>
				{children}
			</div>
		);
	}

	return (
		<label
			htmlFor={htmlFor}
			className={className}
			{...slotAttribute('switch-row')}
		>
			{children}
		</label>
	);
}

export interface SwitchProps
	extends
		Omit<ComponentPropsWithRef<'input'>, 'type' | 'className'>,
		SwitchDefaults {
	/** Label next to the switch. Without one, give the input an `aria-label`. */
	label?: string | ReactNode;
	/** Helper text below the label. */
	description?: string | ReactNode;
	/** Error message below the switch. It marks the input invalid. */
	error?: string;
}

export type { SwitchDefaults } from '#components/switch/switch_defaults';

export function Switch(switchProps: Readonly<SwitchProps>) {
	const {
		label,
		description,
		error,
		unstyled = false,
		fullWidth = false,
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
	} = useComponentDefaults('Switch', switchProps);
	const { fieldId: switchId, errorId, descriptionId } = useFieldIds(id);
	const [isChecked, setIsChecked] = useControlledState(checked, defaultChecked);
	const inputRef = useRef<HTMLInputElement>(null);
	const hasLabel = Boolean(label);
	const describedBy = joinIds(
		callerDescribedBy,
		Boolean(description) && descriptionId,
		error && errorId
	);

	useWarnUnnamedInput(
		'Switch',
		inputRef,
		Boolean(label) ||
			Boolean(ariaLabel?.trim()) ||
			Boolean(ariaLabelledBy?.trim())
	);

	const mergedInputRef = useMemo(() => mergeRefs(inputRef, ref), [ref]);

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setIsChecked(event.target.checked);
		onChange?.(event);
	};

	return (
		<div
			className={clsx(
				!unstyled && 'ms-scheme ms-font-base',
				fullWidth ? 'ms-w-full' : 'ms-w-fit',
				wrapperClassName
			)}
			{...slotAttribute('switch')}
		>
			<ControlRow
				htmlFor={hasLabel ? switchId : undefined}
				className={clsx(
					'ms-flex ms-items-center ms-gap-3',
					props.disabled
						? 'ms-cursor-not-allowed ms-opacity-disabled'
						: 'ms-cursor-pointer'
				)}
			>
				<span
					className={clsx(
						'ms-relative ms-inline-flex ms-w-11 ms-shrink-0',
						'ms-transition-colors ms-duration-normal ms-ease-in-out',
						CONTROL_FOCUS_RING,
						CONTROL_FOCUS_RING_COLOR,
						!unstyled && [
							'ms-rounded-pill ms-border-thick ms-border-transparent',
							isChecked ? SELECTED_FILL : 'ms-bg-neutral-strong',
							error &&
								'ms-ring-focus-width not-[:has(:focus-visible)]:ms-ring-focus-invalid',
						],
						className
					)}
					{...slotAttribute('switch-track')}
				>
					<input
						type="checkbox"
						role="switch"
						ref={mergedInputRef}
						id={switchId}
						className={getInputClassName(hasLabel, props.disabled === true)}
						checked={isChecked}
						onChange={handleChange}
						aria-invalid={!!error}
						aria-describedby={describedBy}
						aria-label={ariaLabel}
						aria-labelledby={ariaLabelledBy}
						{...props}
						{...slotAttribute('switch-input')}
					/>
					<span
						className={clsx(
							'ms-pointer-events-none ms-inline-block ms-h-5 ms-w-5 ms-transform ms-rounded-pill ms-bg-on-selected ms-shadow-raised ms-ring-0',
							'ms-switch-thumb-transition',
							isChecked ? 'ms-translate-x-5.25' : 'ms-translate-x-0'
						)}
						aria-hidden
						{...slotAttribute('switch-thumb')}
					/>
				</span>
				{label && (
					<>
						{typeof label === 'string' ? (
							<span
								className={clsx(FIELD_LABEL_TEXT, 'ms-select-none')}
								{...slotAttribute('switch-label-text')}
							>
								{label}
								{props.required && <RequiredMark slot="switch-required" />}
							</span>
						) : (
							<>
								{label}
								{props.required && <RequiredMark slot="switch-required" />}
							</>
						)}
					</>
				)}
			</ControlRow>
			<FieldDescription
				id={descriptionId}
				description={description}
				className="ms-mt-1 ms-ml-14"
				slot="switch-description"
			/>
			<FieldError
				id={errorId}
				error={error}
				className="ms-mt-1 ms-ml-14"
				slot="switch-error"
			/>
		</div>
	);
}
