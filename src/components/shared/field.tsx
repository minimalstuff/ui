import clsx from 'clsx';
import type { ReactNode } from 'react';

import { FieldDescription } from '#components/shared/field_description';
import { FieldError } from '#components/shared/field_error';
import {
	FIELD_LABEL_TEXT,
	FIELD_REQUIRED_MARK,
} from '#components/shared/field_styles';

interface FieldProps {
	fieldId: string;
	errorId: string;
	descriptionId?: string;
	label?: ReactNode;
	description?: ReactNode;
	error?: string;
	required?: boolean;
	wrapperClassName?: string;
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
	children,
}: Readonly<FieldProps>) => (
	<div className={clsx('ms-w-full', wrapperClassName)}>
		{Boolean(label) &&
			(typeof label === 'string' ? (
				<label
					id={`${fieldId}-label`}
					className={clsx(FIELD_LABEL_TEXT, 'ms-block ms-mb-1')}
					htmlFor={fieldId}
				>
					{label}
					{required && (
						<span className={FIELD_REQUIRED_MARK} aria-hidden="true">
							*
						</span>
					)}
				</label>
			) : (
				<span id={`${fieldId}-label`}>
					{label}
					{required && (
						<span className={FIELD_REQUIRED_MARK} aria-hidden="true">
							*
						</span>
					)}
				</span>
			))}
		{children}
		{descriptionId && (
			<FieldDescription
				id={descriptionId}
				description={description}
				className="ms-mt-1"
			/>
		)}
		<FieldError id={errorId} error={error} className="ms-mt-1" />
	</div>
);
