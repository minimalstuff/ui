import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Combobox } from '#components/combobox/combobox';
import { Input } from '#components/input/input';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';
import { Select } from '#components/select/select';
import { Textarea } from '#components/textarea/textarea';

const OPTIONS = [
	{ value: 'a', label: 'Option A' },
	{ value: 'b', label: 'Option B' },
];
const FIELD_LABELS = [
	'Input',
	'Textarea',
	'Select',
	'Combobox',
	'MultiCombobox',
];
const ERROR = 'Invalid';

function resolveToken(tokenName: string): string {
	const probe = document.createElement('span');
	probe.style.color = `var(${tokenName})`;
	document.body.append(probe);
	const resolved = getComputedStyle(probe).color;
	probe.remove();
	return resolved;
}

describe('Invalid field focus ring', () => {
	it('should keep the focus-invalid ring on every text-entry control with an error when it is focused', () => {
		render(
			<div className="flex w-80 flex-col gap-4">
				<Input label="Input" error={ERROR} />
				<Textarea label="Textarea" error={ERROR} />
				<Select label="Select" options={OPTIONS} error={ERROR} />
				<Combobox label="Combobox" options={OPTIONS} error={ERROR} />
				<MultiCombobox label="MultiCombobox" options={OPTIONS} error={ERROR} />
			</div>
		);
		const invalidRing = resolveToken('--ms-color-focus-invalid');
		const regularRing = resolveToken('--ms-color-focus');

		const focusedShadows = FIELD_LABELS.map((label) => {
			const field = screen.getByLabelText(label);
			field.focus();
			const { boxShadow } = getComputedStyle(field);
			field.blur();
			return boxShadow;
		});

		for (const boxShadow of focusedShadows) {
			expect(boxShadow).toContain(invalidRing);
			expect(boxShadow).not.toContain(regularRing);
		}
	});
});
