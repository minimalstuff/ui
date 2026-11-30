import clsx from 'clsx';
import { type ReactNode } from 'react';

import { FIELD_DESCRIPTION_TEXT } from '#components/shared/field_styles';
import { IconColorSlot } from '#components/shared/icon_color_slot';
import {
	optionCardClasses,
	type ChoiceOption,
} from '#components/shared/option_card_styles';
import { type Radius } from '#components/shared/radius';

interface OptionRowProps {
	item: ChoiceOption;
	htmlFor: string;
	descriptionId: string;
	orientation: 'vertical' | 'horizontal';
	isSelected: boolean;
	isDisabled: boolean;
	isError: boolean;
	radius: Radius | undefined;
	unstyled: boolean;
	className: string | undefined;
	control: ReactNode;
	indicator: ReactNode;
}

/**
 * Presentational option-card row shared by RadioOptions and CheckboxOptions.
 * Takes the control and indicator markup as props since those two group types
 * render different inputs.
 */
export function OptionRow({
	item,
	htmlFor,
	descriptionId,
	orientation,
	isSelected,
	isDisabled,
	isError,
	radius,
	unstyled,
	className,
	control,
	indicator,
}: Readonly<OptionRowProps>) {
	const iconColorClassName = isSelected
		? isError
			? 'ms-text-danger-ink'
			: 'ms-text-selected-ink'
		: 'ms-text-ink-subtle';

	return (
		<label
			htmlFor={htmlFor}
			className={clsx(
				optionCardClasses({
					isSelected,
					isError,
					isDisabled,
					radius,
					radiusFamily: 'panel',
					unstyled,
				}),
				orientation === 'horizontal' && 'ms-flex-1',
				className
			)}
		>
			{control}
			{indicator}

			<span className="ms-flex ms-min-w-0 ms-flex-col">
				<span className="ms-flex ms-items-center ms-gap-1.5">
					{item.icon && (
						<IconColorSlot colorClassName={iconColorClassName}>
							<span
								className={clsx(item.icon, 'ms-h-4 ms-w-4 ms-shrink-0')}
								aria-hidden
							/>
						</IconColorSlot>
					)}
					<span
						lang={item.lang}
						className={clsx(
							'ms-select-none ms-text-sm ms-font-medium',
							isSelected
								? isError
									? 'ms-text-danger-ink'
									: 'ms-text-selected-ink'
								: 'ms-text-ink-muted'
						)}
					>
						{item.label}
					</span>
				</span>
				{item.description && (
					<span
						id={descriptionId}
						lang={item.lang}
						className={clsx(FIELD_DESCRIPTION_TEXT, 'ms-mt-0.5')}
						aria-hidden="true"
					>
						{item.description}
					</span>
				)}
			</span>
		</label>
	);
}
