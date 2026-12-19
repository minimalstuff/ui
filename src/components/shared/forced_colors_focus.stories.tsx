import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { commands } from 'vitest/browser';

import { Button } from '#components/button/button';
import { IconButton } from '#components/icon_button/icon_button';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { Tabs } from '#components/tabs/tabs';
import { getPortalScope } from '#storybook/play_helpers';
import { readStyle } from '#storybook/play_tokens';

const meta = {
	title: 'Theme/Focus in forced colours',
	parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const noop = () => undefined;

function blurFocusedElement(): void {
	if (document.activeElement instanceof HTMLElement) {
		document.activeElement.blur();
	}
}

function readStyles(
	elements: readonly HTMLElement[],
	property: string
): string[] {
	return elements.map((element) => readStyle(element, property));
}

async function expectOutlineOnlyOnKeyboardFocus(
	elements: readonly HTMLElement[]
): Promise<void> {
	await commands.emulateStoryMedia({
		reducedMotion: 'reduce',
		forcedColors: 'active',
	});
	try {
		await expect(readStyles(elements, 'outline-style')).toEqual(
			elements.map(() => 'none')
		);
		await commands.forceStoryPseudoState('focus-visible');
		await expect(readStyles(elements, 'outline-style')).toEqual(
			elements.map(() => 'solid')
		);
		await expect(readStyles(elements, 'outline-width')).not.toContain('0px');
	} finally {
		await commands.clearStoryPseudoStates();
		await commands.emulateStoryMedia({
			reducedMotion: 'reduce',
			forcedColors: 'none',
		});
	}
}

export const Buttons: Story = {
	render: () => (
		<div className="flex items-center gap-3">
			<Button>Button</Button>
			<IconButton icon="i-mdi-close" aria-label="Close" />
		</div>
	),
	play: async ({ canvasElement }) => {
		await expectOutlineOnlyOnKeyboardFocus(
			within(canvasElement).getAllByRole('button')
		);
	},
};

export const MenuItems: Story = {
	render: () => (
		<Menu trigger={<Button>Menu</Button>}>
			<MenuItem onClick={noop}>First</MenuItem>
			<MenuItem onClick={noop}>Second</MenuItem>
		</Menu>
	),
	play: async ({ canvasElement }) => {
		await userEvent.click(within(canvasElement).getByRole('button'));
		const menu = await getPortalScope(canvasElement).findByRole('menu');
		blurFocusedElement();
		await expectOutlineOnlyOnKeyboardFocus(
			within(menu).getAllByRole('menuitem')
		);
	},
};

export const VerticalTabs: Story = {
	render: () => (
		<Tabs
			orientation="vertical"
			items={[
				{ title: 'First', content: 'First panel' },
				{ title: 'Second', content: 'Second panel' },
			]}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectOutlineOnlyOnKeyboardFocus(
			within(canvasElement).getAllByRole('tab')
		);
	},
};
