import clsx from 'clsx';
import type { ReactNode } from 'react';

import { FIELD_DESCRIPTION_TEXT } from '#components/shared/field_styles';
import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';

interface FieldDescriptionProps {
	id: string;
	description?: ReactNode;
	className?: string;
	/** The slot this description is a part of, when its owner names one. */
	slot?: UISlotName;
}

/**
 * Helper text for a field. A string becomes a `<p>`; any other node becomes a
 * `<span>` so callers can nest block markup without landing inside a paragraph.
 */
export const FieldDescription = ({
	id,
	description,
	className,
	slot,
}: Readonly<FieldDescriptionProps>) => {
	const slotProps = slot ? slotAttribute(slot) : undefined;

	if (!description) return null;

	if (typeof description === 'string') {
		return (
			<p
				id={id}
				className={clsx(FIELD_DESCRIPTION_TEXT, className)}
				{...slotProps}
			>
				{description}
			</p>
		);
	}

	return (
		<span
			id={id}
			className={clsx(FIELD_DESCRIPTION_TEXT, 'ms-block', className)}
			{...slotProps}
		>
			{description}
		</span>
	);
};
