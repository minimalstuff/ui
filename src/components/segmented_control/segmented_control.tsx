import clsx from 'clsx';
import { type ComponentPropsWithRef, useId, useRef } from 'react';

import { type SegmentedControlDefaults } from '#components/segmented_control/segmented_control_defaults';
import {
	type SegmentedControlOption,
	SegmentedControlOptionItem,
} from '#components/segmented_control/segmented_control_option';
import { segmentedTrackClasses } from '#components/segmented_control/segmented_control_styles';
import { FIELD_LABEL_TEXT } from '#components/shared/field_styles';
import { slotAttribute } from '#components/shared/ui_slot';
import { useTabIndicatorTransition } from '#components/tabs/use_tab_indicator_transition';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type {
	SegmentedControlDefaults,
	SegmentedControlLabelVisibility,
} from '#components/segmented_control/segmented_control_defaults';
export type { SegmentedControlOption } from '#components/segmented_control/segmented_control_option';

export interface SegmentedControlProps<TValue extends string = string>
	extends
		Omit<ComponentPropsWithRef<'fieldset'>, 'onChange'>,
		SegmentedControlDefaults {
	/** Names the group. */
	legend: string;
	/** Keeps the legend for screen readers only. */
	hideLegend?: boolean;
	/** The choices, shown side by side. */
	options: readonly SegmentedControlOption<TValue>[];
	/** The selected value: the group is always controlled. */
	value: TValue;
	/** Called with the value of the option the user picks. */
	onChange: (value: TValue) => void;
	/** Name shared by the radios; generated when absent. */
	name?: string;
}

/**
 * A single choice among a few options, shown side by side. Native radios: Tab
 * enters the group once, the arrow keys move and select.
 */
export function SegmentedControl<TValue extends string = string>(
	segmentedControlProps: Readonly<SegmentedControlProps<TValue>>
) {
	const {
		legend,
		hideLegend = false,
		options,
		value,
		onChange,
		name: nameProp,
		size = 'sm',
		radius,
		fullWidth = false,
		labelVisibility = 'always',
		unstyled = false,
		className,
		...fieldsetProps
	} = useComponentDefaults('SegmentedControl', segmentedControlProps);
	const generatedName = useId();
	const indicatorRef = useRef<HTMLSpanElement>(null);

	useTabIndicatorTransition({
		activeIndex: options.findIndex((option) => option.value === value),
		indicatorRef,
		isAnimated: !unstyled,
		orientation: 'horizontal',
	});

	return (
		<fieldset
			{...fieldsetProps}
			role="radiogroup"
			className={clsx(
				'ms-scheme ms-font-base ms-m-0 ms-min-w-0 ms-border-0 ms-p-0',
				fullWidth ? 'ms-block ms-w-full' : 'ms-inline-block',
				className
			)}
			{...slotAttribute('segmented-control')}
		>
			<legend
				className={
					hideLegend ? 'ms-sr-only' : clsx(FIELD_LABEL_TEXT, 'ms-mb-2 ms-p-0')
				}
				{...slotAttribute('segmented-control-legend')}
			>
				{legend}
			</legend>
			<div
				className={segmentedTrackClasses(radius, fullWidth, unstyled)}
				{...slotAttribute('segmented-control-track')}
			>
				{options.map((option) => (
					<SegmentedControlOptionItem
						key={option.value}
						option={option}
						name={nameProp ?? generatedName}
						isSelected={option.value === value}
						isDisabled={
							fieldsetProps.disabled === true || option.disabled === true
						}
						size={size}
						radius={radius}
						fullWidth={fullWidth}
						labelVisibility={labelVisibility}
						unstyled={unstyled}
						indicatorRef={indicatorRef}
						onSelect={onChange}
					/>
				))}
			</div>
		</fieldset>
	);
}
