import { Input } from '#components/input/input';
import { SegmentedControl } from '#components/segmented_control/segmented_control';
import { Select } from '#components/select/select';
import { Switch } from '#components/switch/switch';
import type { PlaygroundValue } from '#site/component_page/playground/read_initial_values.ts';
import type { AnyControl, ChoiceControl } from '#site/docs_format.ts';

/** Past this many options the choice no longer fits side by side. */
const MAX_SEGMENTS = 4;
const UNSET_LABEL = 'not set';

type ControlProps<TControl> = {
	control: TControl;
	value: PlaygroundValue;
	hasDefault: boolean;
	isDisabled: boolean;
	onChange: (value: PlaygroundValue) => void;
};

const ChoiceField = ({
	control,
	value,
	hasDefault,
	isDisabled,
	onChange,
}: Readonly<ControlProps<ChoiceControl>>) => {
	const options = [
		...(hasDefault ? [] : [{ value: '', label: UNSET_LABEL }]),
		...control.options.map((option) => ({ value: option, label: option })),
	];

	if (options.length > MAX_SEGMENTS) {
		return (
			<Select
				label={control.prop}
				options={options}
				value={String(value)}
				disabled={isDisabled}
				onChange={(event) => onChange(event.target.value)}
			/>
		);
	}
	return (
		<SegmentedControl
			legend={control.prop}
			options={options}
			value={String(value)}
			disabled={isDisabled}
			onChange={onChange}
		/>
	);
};

export const PlaygroundControlField = ({
	control,
	...props
}: Readonly<ControlProps<AnyControl>>) => {
	if (control.kind === 'choice') {
		return <ChoiceField control={control} {...props} />;
	}
	if (control.kind === 'toggle') {
		return (
			<Switch
				label={control.prop}
				checked={props.value === true}
				disabled={props.isDisabled}
				onChange={(event) => props.onChange(event.target.checked)}
			/>
		);
	}
	return (
		<Input
			label={control.prop}
			value={String(props.value)}
			disabled={props.isDisabled}
			onChange={(event) => props.onChange(event.target.value)}
		/>
	);
};
