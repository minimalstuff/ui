import { useId } from 'react';

import { RADIUS_FAMILY_CHOICES } from '#storybook/theme_generator/theme_options.ts';

type RadiusFamilySelectProps = {
	family: string;
	value: string;
	onChange: (value: string) => void;
};

const CUSTOM_VALUE = '__custom__';

/** The radius of one component family: one of the scale steps, a square corner or a full one. */
export function RadiusFamilySelect({
	family,
	value,
	onChange,
}: Readonly<RadiusFamilySelectProps>) {
	const identifier = useId();
	const isKnown = Object.values(RADIUS_FAMILY_CHOICES).includes(value);

	const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) =>
		onChange(event.target.value);

	return (
		<div className="theme-gen-select">
			<label htmlFor={identifier}>{family}</label>
			<select
				id={identifier}
				value={isKnown ? value : CUSTOM_VALUE}
				onChange={handleChange}
			>
				{isKnown ? null : (
					<option value={CUSTOM_VALUE} disabled>
						Custom
					</option>
				)}
				{Object.entries(RADIUS_FAMILY_CHOICES).map(([name, choice]) => (
					<option key={name} value={choice}>
						{name}
					</option>
				))}
			</select>
		</div>
	);
}
