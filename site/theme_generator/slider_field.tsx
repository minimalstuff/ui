import { useId } from 'react';

type SliderFieldProps = {
	label: string;
	min: number;
	max: number;
	step: number;
	unit: string;
	value: number;
	onChange: (value: string) => void;
	onCommit: () => void;
};

/** A range with its label and current value; the parent turns each change into a token value and ends the undo burst on release. */
export function SliderField({
	label,
	min,
	max,
	step,
	unit,
	value,
	onChange,
	onCommit,
}: Readonly<SliderFieldProps>) {
	const identifier = useId();

	const handleInput = (event: React.ChangeEvent<HTMLInputElement>) =>
		onChange(`${event.target.value}${unit}`);

	return (
		<div className="theme-gen-slider">
			<label htmlFor={identifier}>{label}</label>
			<output htmlFor={identifier}>
				{value}
				{unit}
			</output>
			<input
				id={identifier}
				type="range"
				min={min}
				max={max}
				step={step}
				value={value}
				onChange={handleInput}
				onPointerUp={onCommit}
				onBlur={onCommit}
				onKeyUp={onCommit}
			/>
		</div>
	);
}
