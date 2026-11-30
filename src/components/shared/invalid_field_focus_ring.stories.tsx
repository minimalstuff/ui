import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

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

const meta = {
	title: 'Components/Shared/Invalid field focus ring',
	parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function resolveToken(tokenName: string): string {
	const probe = document.createElement('span');
	probe.style.color = `var(${tokenName})`;
	document.body.append(probe);
	const resolved = getComputedStyle(probe).color;
	probe.remove();
	return resolved;
}

/**
 * Each text-entry control with an error turns its border transparent on
 * focus, so its ring is the only sign of the error and must stay the
 * `focus-invalid` colour, never the regular focus one.
 */
export const InvalidFieldsKeepARedRing: Story = {
	render: () => (
		<div className="flex w-80 flex-col gap-4">
			<Input label="Input" error={ERROR} />
			<Textarea label="Textarea" error={ERROR} />
			<Select label="Select" options={OPTIONS} error={ERROR} />
			<Combobox label="Combobox" options={OPTIONS} error={ERROR} />
			<MultiCombobox label="MultiCombobox" options={OPTIONS} error={ERROR} />
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const invalidRing = resolveToken('--ms-color-focus-invalid');
		const regularRing = resolveToken('--ms-color-focus');

		const focusedShadows = FIELD_LABELS.map((label) => {
			const field = canvas.getByLabelText(label);
			field.focus();
			const { boxShadow } = getComputedStyle(field);
			field.blur();
			return boxShadow;
		});

		await Promise.all(
			focusedShadows.flatMap((boxShadow) => [
				expect(boxShadow).toContain(invalidRing),
				expect(boxShadow).not.toContain(regularRing),
			])
		);
	},
};
