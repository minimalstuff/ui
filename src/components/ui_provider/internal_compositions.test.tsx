import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { Button } from '#components/button/button';
import { IconButton } from '#components/icon_button/icon_button';
import { MenuItem } from '#components/menu_item/menu_item';
import { SplitButton } from '#components/split_button/split_button';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { UIProvider } from '#components/ui_provider/ui_provider';

const LEAK = 'leaked-default';

function noop() {}

function findSlot(slotName: string): HTMLElement {
	const element = document.querySelector<HTMLElement>(
		`[data-ms-slot="${slotName}"]`
	);
	if (!element) throw new Error(`No element has the slot ${slotName}.`);
	return element;
}

describe('internal compositions ignore the defaults of their own type', () => {
	test('should not apply the Button defaults to the main half of a SplitButton', () => {
		render(
			<UIProvider components={{ Button: { className: LEAK, size: 'lg' } }}>
				<SplitButton
					menu={<MenuItem onClick={noop}>More</MenuItem>}
					menuLabel="More"
				>
					Go
				</SplitButton>
			</UIProvider>
		);

		expect(findSlot('split-button-main')).not.toHaveClass(LEAK);
		expect(findSlot('split-button-main')).not.toHaveClass('ms-py-3');
	});

	test('should not apply the IconButton defaults to the chevron of a SplitButton', () => {
		render(
			<UIProvider components={{ IconButton: { className: LEAK, size: 'lg' } }}>
				<SplitButton
					menu={<MenuItem onClick={noop}>More</MenuItem>}
					menuLabel="More"
				>
					Go
				</SplitButton>
			</UIProvider>
		);

		expect(findSlot('split-button-trigger')).not.toHaveClass(LEAK);
		expect(findSlot('split-button-trigger')).not.toHaveClass('ms-p-3');
	});

	test('should not apply the IconButton defaults to the button of a ThemeToggle', () => {
		render(
			<UIProvider components={{ IconButton: { className: LEAK } }}>
				<ThemeToggle />
			</UIProvider>
		);

		expect(screen.getByRole('button')).not.toHaveClass(LEAK);
	});

	test('should not apply the Tooltip defaults to the tooltip of an IconButton', () => {
		render(
			<UIProvider components={{ Tooltip: { panelClassName: LEAK } }}>
				<IconButton icon="ms-icon-check" aria-label="Save" tooltip />
			</UIProvider>
		);
		act(() => {
			fireEvent.pointerEnter(findSlot('tooltip'));
		});

		expect(findSlot('tooltip-panel')).not.toHaveClass(LEAK);
	});

	test('should still apply the IconButton defaults to a standalone IconButton', () => {
		render(
			<UIProvider components={{ IconButton: { className: LEAK } }}>
				<IconButton icon="ms-icon-check" aria-label="Save" />
			</UIProvider>
		);

		expect(findSlot('icon-button')).toHaveClass(LEAK);
	});

	test('should still apply the Button defaults to a standalone Button next to a SplitButton', () => {
		render(
			<UIProvider components={{ Button: { className: LEAK } }}>
				<Button>Alone</Button>
				<SplitButton
					menu={<MenuItem onClick={noop}>More</MenuItem>}
					menuLabel="More"
				>
					Go
				</SplitButton>
			</UIProvider>
		);

		expect(screen.getByRole('button', { name: 'Alone' })).toHaveClass(LEAK);
	});
});
