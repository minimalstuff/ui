type SegmentedButtonsProps<TValue extends string> = {
	label: string;
	options: readonly { value: TValue; label: string }[];
	value: TValue;
	onChange: (value: TValue) => void;
};

/** A few exclusive choices as pressed buttons. */
export function SegmentedButtons<TValue extends string>({
	label,
	options,
	value,
	onChange,
}: Readonly<SegmentedButtonsProps<TValue>>) {
	return (
		<fieldset className="theme-gen-segments" aria-label={label}>
			{options.map((option) => (
				<button
					key={option.value}
					type="button"
					aria-pressed={option.value === value}
					onClick={() => onChange(option.value)}
				>
					{option.label}
				</button>
			))}
		</fieldset>
	);
}
