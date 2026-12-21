import clsx from 'clsx';
import { type ReactNode } from 'react';

import { DecorativeIcon } from '#components/shared/decorative_icon';
import { FIELD_DESCRIPTION_TEXT } from '#components/shared/field_styles';
import { IconColorSlot } from '#components/shared/icon_color_slot';
import {
	optionCardClasses,
	type ChoiceOption,
} from '#components/shared/option_card_styles';
import { type Radius } from '#components/shared/radius';
import { slotAttribute } from '#components/shared/ui_slot';
import { useWarnAccessibleLabel } from '#components/shared/use_warn_accessible_label';

/** The group component an option row belongs to, which names its slots. */
export type OptionRowSlotPrefix = 'checkbox-options' | 'radio-options';

interface OptionRowProps {
	slotPrefix: OptionRowSlotPrefix;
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
	slotPrefix,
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

	useWarnAccessibleLabel(item.label, item.accessibleLabel);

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
			{...slotAttribute(`${slotPrefix}-option`)}
		>
			{control}
			{indicator}

			<span className="ms-flex ms-min-w-0 ms-flex-col">
				<span
					className="ms-flex ms-items-center ms-gap-1.5"
					{...slotAttribute(`${slotPrefix}-option-heading`)}
				>
					{item.icon && (
						<IconColorSlot
							colorClassName={iconColorClassName}
							slot={`${slotPrefix}-option-icon-color`}
						>
							<DecorativeIcon
								icon={item.icon}
								className="ms-icon-size-4 ms-shrink-0"
								slot={`${slotPrefix}-option-icon`}
							/>
						</IconColorSlot>
					)}
					<span
						lang={item.lang}
						aria-hidden={item.accessibleLabel ? 'true' : undefined}
						className={clsx(
							'ms-select-none ms-text-sm ms-font-medium',
							isSelected
								? isError
									? 'ms-text-danger-ink'
									: 'ms-text-selected-ink'
								: 'ms-text-ink-muted'
						)}
						{...slotAttribute(`${slotPrefix}-option-label`)}
					>
						{item.label}
					</span>
					{item.accessibleLabel && (
						<span className="ms-sr-only" lang={item.lang}>
							{item.accessibleLabel}
						</span>
					)}
				</span>
				{item.description && (
					<span
						id={descriptionId}
						lang={item.lang}
						className={clsx(FIELD_DESCRIPTION_TEXT, 'ms-mt-0.5')}
						aria-hidden="true"
						{...slotAttribute(`${slotPrefix}-option-description`)}
					>
						{item.description}
					</span>
				)}
			</span>
		</label>
	);
}
