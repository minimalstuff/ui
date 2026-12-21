import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';

import { Button } from '#components/button/button';
import { IconButton } from '#components/icon_button/icon_button';
import { Input } from '#components/input/input';
import { Select } from '#components/select/select';
import { Tabs } from '#components/tabs/tabs';

const TOUCH_TARGET_PX = 44;

const SELECT_OPTIONS = [{ value: 'a', label: 'Option A' }];
const TAB_ITEMS = [
	{ title: 'One', content: 'First' },
	{ title: 'Two', content: 'Second' },
];

function Controls() {
	return (
		<div className="flex flex-col items-start gap-4 p-6">
			<Button>Save</Button>
			<IconButton icon="i-mdi-close" aria-label="Close" />
			<Input aria-label="Name" />
			<Select aria-label="Choice" options={SELECT_OPTIONS} />
			<Tabs items={TAB_ITEMS} />
		</div>
	);
}

function renderControls(wrapper?: (children: ReactNode) => ReactNode): void {
	const controls = <Controls />;
	render(wrapper ? wrapper(controls) : controls);
}

function getControls(): readonly HTMLElement[] {
	return [
		screen.getByRole('button', { name: 'Save' }),
		screen.getByRole('button', { name: 'Close' }),
		screen.getByRole('textbox', { name: 'Name' }),
		screen.getByRole('combobox', { name: 'Choice' }),
		screen.getByRole('tab', { name: 'One' }),
	];
}

describe('Touch targets', () => {
	it('should keep the default sizes when the minimum height variable is unset', () => {
		renderControls();

		const heights = getControls().map(
			(control) => control.getBoundingClientRect().height
		);
		expect(Math.max(...heights)).toBeLessThan(TOUCH_TARGET_PX);
	});

	it('should grow every control to the touch target when the variable is set on a wrapper', () => {
		renderControls((controls) => (
			<div className="[--ms-control-min-height:2.75rem]">{controls}</div>
		));

		const heights = getControls().map(
			(control) => control.getBoundingClientRect().height
		);
		expect(Math.min(...heights)).toBeGreaterThanOrEqual(TOUCH_TARGET_PX);
		expect(
			screen.getByRole('button', { name: 'Close' }).getBoundingClientRect()
				.width
		).toBeGreaterThanOrEqual(TOUCH_TARGET_PX);
	});
});
