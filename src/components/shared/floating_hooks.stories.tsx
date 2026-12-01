import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { Combobox } from '#components/combobox/combobox';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';
import { Popover } from '#components/popover/popover';
import { toast } from '#components/toast/toast';
import { Toaster } from '#components/toast/toaster';
import { getPortalScope, openMenu } from '#storybook/play_helpers';
import { readStyle, withTokens } from '#storybook/play_tokens';

const meta = {
	title: 'Theme/Component hooks/Floating surfaces',
	parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const noop = () => undefined;
const ARBITRARY_TEST_COLOURS = { a11y: { test: 'off' } } as const;
const FLOATING_HOOKS = {
	'--ms-floating-bg': 'rgb(1, 2, 3)',
	'--ms-floating-border-color': 'rgb(4, 5, 6)',
};
const OPTIONS = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
];

async function expectFloatingHooks(panel: HTMLElement): Promise<void> {
	await withTokens(FLOATING_HOOKS, async () => {
		await expect(readStyle(panel, 'background-color')).toBe('rgb(1, 2, 3)');
		await expect(readStyle(panel, 'border-top-color')).toBe('rgb(4, 5, 6)');
	});
}

function MenuWithSeparator({
	panelClassName,
}: Readonly<{ panelClassName?: string }>) {
	return (
		<Menu trigger={<Button>Options</Button>} panelClassName={panelClassName}>
			<MenuItem onClick={noop}>First</MenuItem>
			<MenuSeparator />
			<MenuItem onClick={noop}>Second</MenuItem>
		</Menu>
	);
}

export const MenuHooks: Story = {
	render: () => <MenuWithSeparator />,
	play: async ({ canvasElement }) => {
		const menu = await openMenu(
			within(canvasElement).getByRole('button', { name: 'Options' }),
			'Options'
		);
		await expectFloatingHooks(menu);
		await withTokens(FLOATING_HOOKS, () =>
			expect(
				readStyle(within(menu).getByRole('separator'), 'border-top-color')
			).toBe('rgb(4, 5, 6)')
		);
	},
};

export const PopoverHooks: Story = {
	render: () => (
		<Popover
			trigger={<Button>Open</Button>}
			aria-label="Panel"
			isOpen
			onOpenChange={noop}
		>
			Content
		</Popover>
	),
	play: async ({ canvasElement }) => {
		await expectFloatingHooks(
			getPortalScope(canvasElement).getByRole('dialog')
		);
	},
};

export const ComboboxHooks: Story = {
	render: () => <Combobox label="Fruit" options={OPTIONS} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByRole('combobox', { name: 'Fruit' }));
		const listbox = await canvas.findByRole('listbox');
		await expectFloatingHooks(listbox.parentElement as HTMLElement);
	},
};

export const MultiComboboxHooks: Story = {
	render: () => <MultiCombobox label="Fruits" options={OPTIONS} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByRole('combobox', { name: 'Fruits' }));
		const listbox = await canvas.findByRole('listbox');
		await expectFloatingHooks(listbox.parentElement as HTMLElement);
	},
};

export const ToastKeepsItsToneUnlessTheBorderHookIsSet: Story = {
	render: () => <Toaster />,
	play: async ({ canvasElement }) => {
		toast.success('Saved');
		const item = await waitFor(() => {
			const found =
				canvasElement.ownerDocument.querySelector<HTMLElement>(
					'[data-ms-toast-id]'
				);
			if (!found) throw new Error('the toast is not shown yet');
			return found;
		});
		const content = item.firstElementChild as HTMLElement;
		const toneFill = readStyle(content, 'background-color');
		const toneBorder = readStyle(content, 'border-top-color');

		await withTokens({ '--ms-floating-bg': 'rgb(1, 2, 3)' }, async () => {
			await expect(readStyle(item, 'background-color')).toBe('rgb(1, 2, 3)');
			await expect(readStyle(content, 'background-color')).toBe(toneFill);
			await expect(readStyle(content, 'border-top-color')).toBe(toneBorder);
		});
		await withTokens({ '--ms-floating-border-color': 'rgb(4, 5, 6)' }, () =>
			expect(readStyle(content, 'border-top-color')).toBe('rgb(4, 5, 6)')
		);
	},
};

export const FloatingHooksFollowALocalSemanticToken: Story = {
	parameters: ARBITRARY_TEST_COLOURS,
	render: () => (
		<MenuWithSeparator panelClassName="[--ms-color-surface-overlay:rgb(9,8,7)] [--ms-color-border-overlay:rgb(3,2,1)]" />
	),
	play: async ({ canvasElement }) => {
		const menu = await openMenu(
			within(canvasElement).getByRole('button', { name: 'Options' }),
			'Options'
		);
		await expect(readStyle(menu, 'background-color')).toBe('rgb(9, 8, 7)');
		await expect(readStyle(menu, 'border-top-color')).toBe('rgb(3, 2, 1)');
	},
};
