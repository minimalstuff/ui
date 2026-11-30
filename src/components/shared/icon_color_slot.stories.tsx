import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { Alert } from '#components/alert/alert';
import { MenuItem } from '#components/menu_item/menu_item';
import { RadioOptions } from '#components/radio_options/radio_options';

const OPTIONS = [
	{ value: 'a', label: 'Option A', icon: 'i-mdi-home' },
	{ value: 'b', label: 'Option B' },
];

const meta = {
	title: 'Components/Shared/Icon colour',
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

function findIcon(canvasElement: HTMLElement, iconClass: string): Element {
	const icon = canvasElement.querySelector(`.${iconClass}`);
	if (!icon) throw new Error(`No icon with the class ${iconClass}`);
	return icon;
}

/**
 * An icon class of the app's own icon preset sets `color: inherit` and is
 * generated after the library stylesheet. The library colour still reaches
 * the icon (through its wrapper) and a colour utility on the icon class wins.
 */
export const LibraryColourHoldsOnAppIcons: Story = {
	render: () => (
		<div className="flex w-80 flex-col gap-4">
			<Alert tone="danger" icon="i-mdi-bell">
				Alert
			</Alert>
			<div role="menu" aria-label="Actions">
				<MenuItem onClick={() => undefined} icon="i-mdi-cog">
					Menu item
				</MenuItem>
				<MenuItem onClick={() => undefined} icon="i-mdi-heart text-red-500">
					Menu item with its own colour
				</MenuItem>
			</div>
			<RadioOptions name="choice" label="Choice" options={OPTIONS} />
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.getByText('Alert')).toBeInTheDocument();

		await expect(
			getComputedStyle(findIcon(canvasElement, 'i-mdi-bell')).color
		).toBe(resolveToken('--ms-color-danger-ink'));
		await expect(
			getComputedStyle(findIcon(canvasElement, 'i-mdi-cog')).color
		).toBe(resolveToken('--ms-color-ink-subtle'));
		await expect(
			getComputedStyle(findIcon(canvasElement, 'i-mdi-home')).color
		).toBe(resolveToken('--ms-color-ink-subtle'));
		await expect(
			getComputedStyle(findIcon(canvasElement, 'i-mdi-heart')).color
		).not.toBe(resolveToken('--ms-color-ink-subtle'));
	},
};
