import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Button } from '#components/button/button';
import { Combobox } from '#components/combobox/combobox';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';
import { Popover } from '#components/popover/popover';
import { toast } from '#components/toast/toast';
import { Toaster } from '#components/toast/toaster';
import { openMenu } from '#testing/play_helpers.ts';
import { readStyle, withTokens } from '#testing/play_tokens.ts';

const noop = () => undefined;
const FLOATING_HOOKS = {
	'--ms-floating-bg': 'rgb(1, 2, 3)',
	'--ms-floating-border-color': 'rgb(4, 5, 6)',
};
const OPTIONS = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
];

type FloatingReading = { background: string; borderColor: string };

async function readFloatingHooks(panel: HTMLElement): Promise<FloatingReading> {
	let reading: FloatingReading | undefined;
	await withTokens(FLOATING_HOOKS, () => {
		reading = {
			background: readStyle(panel, 'background-color'),
			borderColor: readStyle(panel, 'border-top-color'),
		};
	});
	if (!reading) throw new Error('the floating hooks were not read');
	return reading;
}

const FLOATING_HOOK_READING: FloatingReading = {
	background: 'rgb(1, 2, 3)',
	borderColor: 'rgb(4, 5, 6)',
};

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

describe('Floating surface component hooks', () => {
	it('should read the floating hooks on the Menu panel and its separator', async () => {
		render(<MenuWithSeparator />);
		const menu = await openMenu(
			screen.getByRole('button', { name: 'Options' }),
			'Options'
		);

		expect(await readFloatingHooks(menu)).toEqual(FLOATING_HOOK_READING);
		await withTokens(FLOATING_HOOKS, () =>
			expect(
				readStyle(within(menu).getByRole('separator'), 'border-top-color')
			).toBe('rgb(4, 5, 6)')
		);
	});

	it('should read the floating hooks on the Popover panel', async () => {
		render(
			<Popover
				trigger={<Button>Open</Button>}
				aria-label="Panel"
				isOpen
				onOpenChange={noop}
			>
				Content
			</Popover>
		);

		expect(
			await readFloatingHooks(await within(document.body).findByRole('dialog'))
		).toEqual(FLOATING_HOOK_READING);
	});

	it('should read the floating hooks on the Combobox panel', async () => {
		render(<Combobox label="Fruit" options={OPTIONS} />);

		await userEvent.click(screen.getByRole('combobox', { name: 'Fruit' }));
		const listbox = await screen.findByRole('listbox');

		expect(
			await readFloatingHooks(listbox.parentElement as HTMLElement)
		).toEqual(FLOATING_HOOK_READING);
	});

	it('should read the floating hooks on the MultiCombobox panel', async () => {
		render(<MultiCombobox label="Fruits" options={OPTIONS} />);

		await userEvent.click(screen.getByRole('combobox', { name: 'Fruits' }));
		const listbox = await screen.findByRole('listbox');

		expect(
			await readFloatingHooks(listbox.parentElement as HTMLElement)
		).toEqual(FLOATING_HOOK_READING);
	});

	it('should keep the tone of a toast whatever the floating hooks are', async () => {
		render(<Toaster />);
		toast.success('Saved');
		const item = await waitFor(() => {
			const found = document.querySelector<HTMLElement>('[data-ms-toast-id]');
			if (!found) throw new Error('the toast is not shown yet');
			return found;
		});
		const content = item.firstElementChild as HTMLElement;
		const toneFill = readStyle(content, 'background-color');
		const toneBorder = readStyle(content, 'border-top-color');

		await withTokens(FLOATING_HOOKS, () => {
			expect(readStyle(item, 'background-color')).toBe('rgb(1, 2, 3)');
			expect(readStyle(content, 'background-color')).toBe(toneFill);
			expect(readStyle(content, 'border-top-color')).toBe(toneBorder);
		});
	});

	it('should follow a semantic token set locally', async () => {
		const { unmount } = render(
			<MenuWithSeparator panelClassName="[--ms-color-surface-overlay:rgb(9,8,7)] [--ms-color-border-overlay:rgb(3,2,1)]" />
		);
		const menu = await openMenu(
			screen.getByRole('button', { name: 'Options' }),
			'Options'
		);

		expect(readStyle(menu, 'background-color')).toBe('rgb(9, 8, 7)');
		expect(readStyle(menu, 'border-top-color')).toBe('rgb(3, 2, 1)');
		unmount();
	});
});
