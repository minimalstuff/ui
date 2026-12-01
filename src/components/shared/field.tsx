import clsx from 'clsx';
import type { ReactNode } from 'react';

import { FieldDescription } from '#components/shared/field_description';
import { FieldError } from '#components/shared/field_error';
import { FIELD_LABEL_TEXT } from '#components/shared/field_styles';
import { RequiredMark } from '#components/shared/required_mark';
import { slotAttribute } from '#components/shared/ui_slot';

/** The field components that name the slots of their `Field`: its parts are `<prefix>-label`, `-description` and `-error`. */
export type FieldSlotPrefix =
	| 'input'
	| 'textarea'
	| 'select'
	| 'combobox'
	| 'multi-combobox';

interface FieldProps {
	fieldId: string;
	errorId: string;
	descriptionId?: string;
	label?: ReactNode;
	description?: ReactNode;
	error?: string;
	required?: boolean;
	wrapperClassName?: string;
	/** The field component this wraps, which names its slots. Without it the wrapper and its parts have none. */
	slotPrefix?: FieldSlotPrefix;
	children: ReactNode;
}

/**
 * Wrapper, label, description and error message shared by the text-entry fields (Input,
 * Textarea, Select, Combobox). A string `label` becomes a real `<label>` bound
 * to `fieldId`; any other node is wrapped in a `<span id="{fieldId}-label">` the
 * control references through `aria-labelledby` (see `resolveNodeLabelledBy`),
 * with the required mark appended either way.
 */
export const Field = ({
	fieldId,
	errorId,
	descriptionId,
	label,
	description,
	error,
	required = false,
	wrapperClassName,
	slotPrefix,
	children,
}: Readonly<FieldProps>) => (
	<div
		className={clsx('ms-w-full', wrapperClassName)}
		{...(slotPrefix && slotAttribute(slotPrefix))}
	>
		{Boolean(label) &&
			(typeof label === 'string' ? (
				<label
					id={`${fieldId}-label`}
					className={clsx(FIELD_LABEL_TEXT, 'ms-block ms-mb-1')}
					htmlFor={fieldId}
					{...(slotPrefix && slotAttribute(`${slotPrefix}-label`))}
				>
					{label}
					{required && (
						<RequiredMark slot={slotPrefix && `${slotPrefix}-required`} />
					)}
				</label>
			) : (
				<span
					id={`${fieldId}-label`}
					{...(slotPrefix && slotAttribute(`${slotPrefix}-label`))}
				>
					{label}
					{required && (
						<RequiredMark slot={slotPrefix && `${slotPrefix}-required`} />
					)}
				</span>
			))}
		{children}
		{descriptionId && (
			<FieldDescription
				id={descriptionId}
				description={description}
				className="ms-mt-1"
				slot={slotPrefix && `${slotPrefix}-description`}
			/>
		)}
		<FieldError
			id={errorId}
			error={error}
			className="ms-mt-1"
			slot={slotPrefix && `${slotPrefix}-error`}
		/>
	</div>
);
