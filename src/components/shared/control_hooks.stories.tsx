import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { SplitButton } from '#components/split_button/split_button';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { startThemeSync } from '#stores/theme_store/theme_store';
import { readStyle, withTokens } from '#storybook/play_tokens';

const meta = {
	title: 'Theme/Component hooks/Controls',
	parameters: { layout: 'centered' },
	beforeEach: () => startThemeSync(),
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const ARBITRARY_TEST_COLOURS = { a11y: { test: 'off' } } as const;
const THEME_TOGGLE_COLOURS = {
	light: 'rgb(1, 2, 3)',
	dark: 'rgb(4, 5, 6)',
	system: 'rgb(7, 8, 9)',
} as const;
const ALPHA_PATTERN = /\/\s*([\d.]+)\)/;

function findThemeToggleIcon(canvasElement: HTMLElement): Promise<HTMLElement> {
	return waitFor(() => {
		const icon = canvasElement.querySelector<HTMLElement>(
			'[class*="ms-theme-toggle-"]'
		);
		if (!icon) throw new Error('the theme toggle has no coloured icon yet');
		return icon;
	});
}

function readAlpha(colour: string): number {
	const alpha = ALPHA_PATTERN.exec(colour)?.[1];
	return alpha === undefined ? 1 : Number(alpha);
}

export const ButtonFontWeightHook: Story = {
	render: () => <Button>Save</Button>,
	play: async ({ canvasElement }) => {
		const button = within(canvasElement).getByRole('button');
		await expect(readStyle(button, 'font-weight')).toBe('500');
		await withTokens({ '--ms-button-font-weight': '800' }, () =>
			expect(readStyle(button, 'font-weight')).toBe('800')
		);
	},
};

export const ButtonFontWeightFollowsALocalSemanticToken: Story = {
	parameters: ARBITRARY_TEST_COLOURS,
	render: () => <Button className="[--ms-font-weight-medium:900]">Save</Button>,
	play: async ({ canvasElement }) => {
		const button = within(canvasElement).getByRole('button');
		await expect(readStyle(button, 'font-weight')).toBe('900');
	},
};

export const ThemeToggleHooks: Story = {
	render: () => <ThemeToggle />,
	play: async ({ canvasElement }) => {
		const icon = await findThemeToggleIcon(canvasElement);
		const mode = /ms-theme-toggle-(light|dark|system)/.exec(
			icon.className
		)?.[1];
		if (mode !== 'light' && mode !== 'dark' && mode !== 'system') {
			throw new Error('the theme toggle has no known mode');
		}
		await withTokens(
			{
				'--ms-theme-toggle-light-color': THEME_TOGGLE_COLOURS.light,
				'--ms-theme-toggle-dark-color': THEME_TOGGLE_COLOURS.dark,
				'--ms-theme-toggle-system-color': THEME_TOGGLE_COLOURS.system,
			},
			() => expect(readStyle(icon, 'color')).toBe(THEME_TOGGLE_COLOURS[mode])
		);
	},
};

export const ThemeToggleFollowsALocalSemanticToken: Story = {
	parameters: ARBITRARY_TEST_COLOURS,
	render: () => (
		<div className="[--ms-color-warning-ink:rgb(9,8,7)] [--ms-color-ink-muted:rgb(9,8,7)] [--ms-color-primary-ink:rgb(9,8,7)]">
			<ThemeToggle />
		</div>
	),
	play: async ({ canvasElement }) => {
		const icon = await findThemeToggleIcon(canvasElement);
		await expect(readStyle(icon, 'color')).toBe('rgb(9, 8, 7)');
	},
};

export const SplitButtonQuietDividerHook: Story = {
	render: () => (
		<SplitButton menu={null} menuLabel="More" variant="ghost">
			Save
		</SplitButton>
	),
	play: async ({ canvasElement }) => {
		const trigger = within(canvasElement).getByRole('button', { name: 'More' });
		const defaultAlpha = readAlpha(readStyle(trigger, 'border-left-color'));
		await withTokens({ '--ms-split-button-quiet-divider-opacity': '80%' }, () =>
			expect(
				readAlpha(readStyle(trigger, 'border-left-color'))
			).toBeGreaterThan(defaultAlpha)
		);
		await expect(defaultAlpha).toBeCloseTo(0.25, 2);
	},
};
