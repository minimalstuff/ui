import clsx from 'clsx';
import { type RefObject } from 'react';

import { type SegmentedControlLabelVisibility } from '#components/segmented_control/segmented_control_defaults';
import {
	SEGMENTED_ICON_SIZE_CLASSES,
	segmentedIndicatorClasses,
	segmentedOptionClasses,
} from '#components/segmented_control/segmented_control_styles';
import { DecorativeIcon } from '#components/shared/decorative_icon';
import type { IconValue } from '#components/shared/icon_value';
import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';
import { slotAttribute } from '#components/shared/ui_slot';
import { useWarnAccessibleLabel } from '#components/shared/use_warn_accessible_label';

export type SegmentedControlOption<TValue extends string = string> = {
	value: TValue;
	label: string;
	/** A decorative icon before the label: an icon class (for example `i-mdi-home`) or an element such as an `<svg>`. */
	icon?: IconValue;
	/** Replaces the label as the accessible name; it must start with the visible label. */
	accessibleLabel?: string;
	disabled?: boolean;
};

type SegmentedControlOptionItemProps<TValue extends string> = {
	option: SegmentedControlOption<TValue>;
	name: string;
	isSelected: boolean;
	isDisabled: boolean;
	size: ControlSize;
	radius: Radius | undefined;
	fullWidth: boolean;
	labelVisibility: SegmentedControlLabelVisibility;
	unstyled: boolean;
	indicatorRef: RefObject<HTMLSpanElement | null>;
	onSelect: (value: TValue) => void;
};

export function SegmentedControlOptionItem<TValue extends string>(
	props: Readonly<SegmentedControlOptionItemProps<TValue>>
) {
	const { option, name, isSelected, isDisabled, size, unstyled } = props;
	useWarnAccessibleLabel(option.label, option.accessibleLabel);

	const isLabelHiddenWhenNarrow =
		props.labelVisibility === 'wide' && option.icon !== undefined;
	const handleChange = () => props.onSelect(option.value);

	return (
		<label
			className={segmentedOptionClasses({
				isSelected,
				isDisabled,
				size,
				radius: props.radius,
				fullWidth: props.fullWidth,
				unstyled,
			})}
			{...slotAttribute('segmented-control-option')}
		>
			<input
				type="radio"
				className="ms-sr-only"
				name={name}
				value={option.value}
				checked={isSelected}
				disabled={isDisabled}
				aria-label={option.accessibleLabel}
				onChange={handleChange}
			/>
			{isSelected && !unstyled && (
				<span
					ref={props.indicatorRef}
					aria-hidden="true"
					className={segmentedIndicatorClasses(props.radius)}
					{...slotAttribute('segmented-control-indicator')}
				/>
			)}
			{option.icon && (
				<DecorativeIcon
					icon={option.icon}
					className={clsx('ms-shrink-0', SEGMENTED_ICON_SIZE_CLASSES[size])}
					slot="segmented-control-icon"
				/>
			)}
			<span
				className={clsx(
					isLabelHiddenWhenNarrow && 'ms-segmented-control-wide-label'
				)}
				{...slotAttribute('segmented-control-label')}
			>
				{option.label}
			</span>
		</label>
	);
}
