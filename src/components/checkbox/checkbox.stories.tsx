import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Checkbox } from '#components/checkbox/checkbox';
import { expectFocusOn } from '#storybook/play_helpers';

const meta = {
	title: 'Components/Checkbox',
	component: Checkbox,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		label: {
			control: 'text',
			description: 'Label next to the checkbox',
		},
		description: {
			control: 'text',
			description: 'Helper text below the label',
		},
		error: {
			control: 'text',
			description: 'Error message below the checkbox',
		},
		disabled: {
			control: 'boolean',
			description: 'Disable the checkbox',
		},
		radius: {
			control: 'select',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
			description: 'Border radius of the box',
		},
		unstyled: {
			control: 'boolean',
			description: 'Strip built-in border/background styling from the box',
		},
		fullWidth: {
			control: 'boolean',
			description: 'Stretch the wrapper to the full width of its container',
		},
		variant: {
			control: 'radio',
			options: ['inline', 'card'],
			description: 'Renders the checkbox as a plain inline control or a card',
		},
	},
	decorators: [
		(Story) => (
			<div style={{ width: 320 }}>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		'aria-label': 'Accept terms and conditions',
	},
};

export const TabFocusesTheCheckboxWithARing: Story = {
	...Default,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const checkbox = canvas.getByRole('checkbox', {
			name: 'Accept terms and conditions',
		});

		await step(
			'Tab focuses the checkbox and shows the focus ring',
			async () => {
				await userEvent.tab();
				await expectFocusOn(checkbox);
				const ring = checkbox.parentElement;
				if (!ring) throw new Error('expected a focus-ring wrapper element');
				await expect(getComputedStyle(ring).boxShadow).not.toBe('none');
			}
		);
	},
};

export const WithLabel: Story = {
	args: {
		label: 'Accept terms and conditions',
	},
};

export const WithDescription: Story = {
	args: {
		label: 'Subscribe to newsletter',
		description: 'We will send you updates about new features and tips.',
	},
};

export const Checked: Story = {
	args: {
		label: 'Subscribe to newsletter',
		defaultChecked: true,
	},
};

export const WithError: Story = {
	args: {
		label: 'Accept terms and conditions',
		error: 'You must accept the terms to continue',
	},
};

export const Disabled: Story = {
	args: {
		label: 'Disabled option',
		disabled: true,
	},
};

export const DisabledChecked: Story = {
	args: {
		label: 'Disabled and checked',
		disabled: true,
		defaultChecked: true,
	},
};

export const Required: Story = {
	args: {
		label: 'I agree to the privacy policy',
		required: true,
	},
};

export const RequiredWithError: Story = {
	args: {
		label: 'I agree to the privacy policy',
		required: true,
		error: 'This field is required',
	},
};

export const Controlled: Story = {
	args: {
		label: 'Controlled checkbox',
		checked: true,
	},
};

export const Card: Story = {
	args: {
		label: 'Email notifications',
		description: 'Receive updates about your account activity',
		variant: 'card',
	},
};

export const CardChecked: Story = {
	args: {
		label: 'Email notifications',
		description: 'Receive updates about your account activity',
		variant: 'card',
		defaultChecked: true,
	},
};

export const Indeterminate: Story = {
	args: {
		label: 'Select all',
		indeterminate: true,
	},
};

const SELECT_ALL_ITEMS = ['Email', 'SMS', 'Push'] as const;

function SelectAllExample() {
	const [selectedItems, setSelectedItems] = useState<readonly string[]>([
		SELECT_ALL_ITEMS[0],
	]);
	const isAllSelected = selectedItems.length === SELECT_ALL_ITEMS.length;
	const isSomeSelected = selectedItems.length > 0 && !isAllSelected;

	const toggleAll = () => {
		setSelectedItems(isAllSelected ? [] : SELECT_ALL_ITEMS);
	};

	const toggleItem = (item: string) => {
		setSelectedItems((previous) =>
			previous.includes(item)
				? previous.filter((selected) => selected !== item)
				: [...previous, item]
		);
	};

	return (
		<div className="flex flex-col gap-2">
			<Checkbox
				label="Select all"
				checked={isAllSelected}
				indeterminate={isSomeSelected}
				onChange={toggleAll}
			/>
			<div className="ml-6 flex flex-col gap-2">
				{SELECT_ALL_ITEMS.map((item) => (
					<Checkbox
						key={item}
						label={item}
						checked={selectedItems.includes(item)}
						onChange={() => toggleItem(item)}
					/>
				))}
			</div>
		</div>
	);
}

export const SelectAll: Story = {
	render: () => <SelectAllExample />,
};

export const SelectAllTogglesTheParent: Story = {
	...SelectAll,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const parent = canvas.getByRole<HTMLInputElement>('checkbox', {
			name: 'Select all',
		});

		await expect(parent.indeterminate).toBe(true);

		await userEvent.click(parent);
		await expect(parent).toBeChecked();

		await userEvent.click(parent);
		await expect(parent).not.toBeChecked();
	},
};

export const CardWithError: Story = {
	args: {
		label: 'Accept terms and conditions',
		variant: 'card',
		error: 'You must accept the terms to continue',
	},
};

async function expectInputAtCentreOf(
	input: HTMLElement,
	target: Element
): Promise<void> {
	const { left, top, width, height } = target.getBoundingClientRect();
	const hit = document.elementFromPoint(left + width / 2, top + height / 2);
	await expect(hit).toBe(input);
}

export const Unlabelled: Story = {
	args: {
		'aria-label': 'Select row',
	},
};

export const UnlabelledInputCoversTheBox: Story = {
	...Unlabelled,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const checkbox = canvas.getByRole('checkbox', { name: 'Select row' });
		const visualBox = checkbox.nextElementSibling;
		if (!visualBox)
			throw new Error('expected the visual box next to the input');

		await expectInputAtCentreOf(checkbox, visualBox);
		await userEvent.click(checkbox);
		await expect(checkbox).toBeChecked();
	},
};

export const UnlabelledCard: Story = {
	args: {
		'aria-label': 'Select row',
		variant: 'card',
	},
	render: (args) => (
		<div data-testid="card-host">
			<Checkbox {...args} />
		</div>
	),
};

export const UnlabelledInputCoversTheCard: Story = {
	...UnlabelledCard,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const checkbox = canvas.getByRole('checkbox', { name: 'Select row' });
		const card = checkbox.parentElement?.parentElement;
		if (!card) throw new Error('expected the card container');

		await expectInputAtCentreOf(checkbox, card);
		await userEvent.click(checkbox);
		await expect(checkbox).toBeChecked();
	},
};
