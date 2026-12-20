import { render, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CountsExample } from '#components/badge/examples/counts.example';
import { CustomToneExample } from '#components/badge/examples/custom_tone.example';
import { UnstyledExample } from '#components/badge/examples/unstyled.example';

const COUNT_SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const COUNT_HEIGHTS_PX = [16, 20, 24, 28];
const ROUND_COUNT_WIDTHS_PX = [16, 24, 28];
const CUSTOM_LOOK = [
	'rgb(109, 40, 217)',
	'rgb(255, 255, 255)',
	'rgb(76, 29, 149)',
];

describe('Badge', () => {
	it('should make a one-digit count as wide as it is tall at every size but sm', () => {
		const { container } = render(<CountsExample />);

		const sizes = within(container)
			.getAllByText('3')
			.map((badge) => badge.getBoundingClientRect());

		expect(sizes.map(({ height }) => height)).toEqual(COUNT_HEIGHTS_PX);
		const widthsOfRoundSizes = sizes
			.filter((_, index) => COUNT_SIZES[index] !== 'sm')
			.map(({ width }) => width);
		expect(widthsOfRoundSizes).toEqual(ROUND_COUNT_WIDTHS_PX);
	});

	it('should let the --ms-badge-* hooks win over color and variant', () => {
		const { container } = render(<CustomToneExample />);

		const looks = ['Suggested', '4'].map((text) => {
			const style = getComputedStyle(within(container).getByText(text));
			return [style.backgroundColor, style.color, style.borderTopColor];
		});

		expect(looks).toEqual([CUSTOM_LOOK, CUSTOM_LOOK]);
	});

	it('should keep only the layout classes of an unstyled badge', () => {
		const { container } = render(<UnstyledExample />);

		const badge = within(container).getByText('Custom badge');

		expect(badge).toHaveClass('ms-inline-flex', 'ms-items-center');
		expect(badge).not.toHaveClass('ms-border');
	});
});
