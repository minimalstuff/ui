import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { commands } from 'vitest/browser';

import { Button } from '#components/button/button';
import { IconButton } from '#components/icon_button/icon_button';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { Tabs } from '#components/tabs/tabs';
import { readStyle } from '#testing/play_tokens.ts';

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

type OutlineSummary = {
	readonly restingStyles: string[];
	readonly keyboardFocusedStyles: string[];
	readonly hasZeroWidthOutline: boolean;
};

async function summariseOutlinesInForcedColours(
	elements: readonly HTMLElement[]
): Promise<OutlineSummary> {
	await commands.emulateStoryMedia({
		reducedMotion: 'reduce',
		forcedColors: 'active',
	});
	try {
		const restingStyles = readStyles(elements, 'outline-style');
		await commands.forceStoryPseudoState('focus-visible');
		return {
			restingStyles,
			keyboardFocusedStyles: readStyles(elements, 'outline-style'),
			hasZeroWidthOutline: readStyles(elements, 'outline-width').includes(
				'0px'
			),
		};
	} finally {
		await commands.clearStoryPseudoStates();
		await commands.emulateStoryMedia({
			reducedMotion: 'reduce',
			forcedColors: 'none',
		});
	}
}

function expectedOutlines(elements: readonly HTMLElement[]): OutlineSummary {
	return {
		restingStyles: elements.map(() => 'none'),
		keyboardFocusedStyles: elements.map(() => 'solid'),
		hasZeroWidthOutline: false,
	};
}

describe('Focus in forced colours', () => {
	it('should draw an outline on the focus of Button and IconButton only for keyboard focus', async () => {
		render(
			<div className="flex items-center gap-3">
				<Button>Button</Button>
				<IconButton icon="i-mdi-close" aria-label="Close" />
			</div>
		);

		const elements = screen.getAllByRole('button');
		expect(await summariseOutlinesInForcedColours(elements)).toEqual(
			expectedOutlines(elements)
		);
	});

	it('should draw an outline on the focus of menu items only for keyboard focus', async () => {
		render(
			<Menu trigger={<Button>Menu</Button>}>
				<MenuItem onClick={noop}>First</MenuItem>
				<MenuItem onClick={noop}>Second</MenuItem>
			</Menu>
		);
		await userEvent.click(screen.getByRole('button'));
		const menu = await within(document.body).findByRole('menu');
		blurFocusedElement();

		const elements = within(menu).getAllByRole('menuitem');
		expect(await summariseOutlinesInForcedColours(elements)).toEqual(
			expectedOutlines(elements)
		);
	});

	it('should draw an outline on the focus of vertical tabs only for keyboard focus', async () => {
		render(
			<Tabs
				orientation="vertical"
				items={[
					{ title: 'First', content: 'First panel' },
					{ title: 'Second', content: 'Second panel' },
				]}
			/>
		);

		const elements = screen.getAllByRole('tab');
		expect(await summariseOutlinesInForcedColours(elements)).toEqual(
			expectedOutlines(elements)
		);
	});
});
