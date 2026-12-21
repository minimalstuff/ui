import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Alert } from '#components/alert/alert';
import { MenuItem } from '#components/menu_item/menu_item';
import { RadioOptions } from '#components/radio_options/radio_options';

const OPTIONS = [
	{ value: 'a', label: 'Option A', icon: 'i-mdi-home' },
	{ value: 'b', label: 'Option B' },
];

function resolveToken(tokenName: string): string {
	const probe = document.createElement('span');
	probe.style.color = `var(${tokenName})`;
	document.body.append(probe);
	const resolved = getComputedStyle(probe).color;
	probe.remove();
	return resolved;
}

function readIconColour(container: HTMLElement, iconClass: string): string {
	const icon = container.querySelector(`.${iconClass}`);
	if (!icon) throw new Error(`No icon with the class ${iconClass}`);
	return getComputedStyle(icon).color;
}

describe('Icon colour', () => {
	it('should keep the library colour on icons of the app icon preset and let a colour utility win', () => {
		const { container } = render(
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
		);

		expect(screen.getByText('Alert')).toBeInTheDocument();
		expect(readIconColour(container, 'i-mdi-bell')).toBe(
			resolveToken('--ms-color-danger-ink')
		);
		expect(readIconColour(container, 'i-mdi-cog')).toBe(
			resolveToken('--ms-color-ink-subtle')
		);
		expect(readIconColour(container, 'i-mdi-home')).toBe(
			resolveToken('--ms-color-ink-subtle')
		);
		expect(readIconColour(container, 'i-mdi-heart')).not.toBe(
			resolveToken('--ms-color-ink-subtle')
		);
	});
});
