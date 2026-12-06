import {
	readThemeValue,
	type PanelProps,
} from '#storybook/theme_generator/panel_props.ts';
import { SliderField } from '#storybook/theme_generator/slider_field';

type TokenSliderProps = PanelProps & {
	name: string;
	label: string;
	min: number;
	max: number;
	step: number;
	unit: string;
	fallback: number;
};

/** A slider bound to one token whose value is a number with a unit; a value that is not one (a `var()`) reads as the fallback. */
export function TokenSlider({
	name,
	label,
	min,
	max,
	step,
	unit,
	fallback,
	theme,
	stock,
	onEdit,
	onEndBurst,
}: Readonly<TokenSliderProps>) {
	const parsed = Number.parseFloat(readThemeValue({ theme, stock }, name));
	const value = Number.isNaN(parsed) ? fallback : parsed;
	const handleChange = (next: string) => onEdit({ [name]: next }, name);

	return (
		<SliderField
			label={label}
			min={min}
			max={max}
			step={step}
			unit={unit}
			value={value}
			onChange={handleChange}
			onCommit={onEndBurst}
		/>
	);
}
