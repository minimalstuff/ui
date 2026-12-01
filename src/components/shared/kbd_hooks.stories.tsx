import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { Kbd } from '#components/kbd/kbd';
import { readStyle, withTokens } from '#storybook/play_tokens';

const meta = {
	title: 'Theme/Component hooks/Kbd',
	parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const ARBITRARY_TEST_COLOURS = { a11y: { test: 'off' } } as const;
const COURIER = 'Courier New';

export const KbdHooks: Story = {
	render: () => <Kbd>ctrl</Kbd>,
	play: async ({ canvasElement }) => {
		const kbd = within(canvasElement).getByText('ctrl');
		await withTokens(
			{
				'--ms-kbd-bg': 'rgb(1, 2, 3)',
				'--ms-kbd-color': 'rgb(4, 5, 6)',
				'--ms-kbd-border-color': 'rgb(7, 8, 9)',
				'--ms-kbd-border-width': '3px',
				'--ms-kbd-font-size': '19px',
				'--ms-kbd-font-weight': '800',
				'--ms-kbd-radius': '9px',
				'--ms-kbd-text-transform': 'none',
				'--ms-kbd-font-family': COURIER,
			},
			async () => {
				await expect(readStyle(kbd, 'background-color')).toBe('rgb(1, 2, 3)');
				await expect(readStyle(kbd, 'color')).toBe('rgb(4, 5, 6)');
				await expect(readStyle(kbd, 'border-top-color')).toBe('rgb(7, 8, 9)');
				await expect(readStyle(kbd, 'border-top-width')).toBe('3px');
				await expect(readStyle(kbd, 'font-size')).toBe('19px');
				await expect(readStyle(kbd, 'font-weight')).toBe('800');
				await expect(readStyle(kbd, 'border-top-left-radius')).toBe('9px');
				await expect(readStyle(kbd, 'text-transform')).toBe('none');
				await expect(readStyle(kbd, 'font-family')).toContain(COURIER);
			}
		);
	},
};

export const KbdKeepsUppercaseAndMonospaceByDefault: Story = {
	render: () => <Kbd>ctrl</Kbd>,
	play: async ({ canvasElement }) => {
		const kbd = within(canvasElement).getByText('ctrl');
		await expect(readStyle(kbd, 'text-transform')).toBe('uppercase');
		await expect(readStyle(kbd, 'font-family')).toContain('monospace');
	},
};

export const KbdRadiusPropBeatsTheRadiusHook: Story = {
	render: () => <Kbd radius="none">ctrl</Kbd>,
	play: async ({ canvasElement }) => {
		const kbd = within(canvasElement).getByText('ctrl');
		await withTokens({ '--ms-kbd-radius': '9px' }, () =>
			expect(readStyle(kbd, 'border-top-left-radius')).toBe('0px')
		);
	},
};

export const KbdHooksFollowALocalSemanticToken: Story = {
	parameters: ARBITRARY_TEST_COLOURS,
	render: () => (
		<Kbd className="[--ms-color-neutral-soft:rgb(9,8,7)] [--ms-color-ink-muted:rgb(6,5,4)] [--ms-color-border:rgb(3,2,1)] [--ms-font-size-xs:17px] [--ms-radius-selector:7px]">
			ctrl
		</Kbd>
	),
	play: async ({ canvasElement }) => {
		const kbd = within(canvasElement).getByText('ctrl');
		await expect(readStyle(kbd, 'background-color')).toBe('rgb(9, 8, 7)');
		await expect(readStyle(kbd, 'color')).toBe('rgb(6, 5, 4)');
		await expect(readStyle(kbd, 'border-top-color')).toBe('rgb(3, 2, 1)');
		await expect(readStyle(kbd, 'font-size')).toBe('17px');
		await expect(readStyle(kbd, 'border-top-left-radius')).toBe('7px');
	},
};
