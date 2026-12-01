import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { Card } from '#components/card/card';
import { readStyle, withTokens } from '#storybook/play_tokens';

const meta = {
	title: 'Theme/Component hooks/Card',
	parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const ARBITRARY_TEST_COLOURS = { a11y: { test: 'off' } } as const;
const OFFSET_PX = 120;

export const CardHooks: Story = {
	render: () => <Card>Body</Card>,
	play: async ({ canvasElement }) => {
		const card = within(canvasElement).getByText('Body');
		await withTokens(
			{
				'--ms-card-bg': 'rgb(1, 2, 3)',
				'--ms-card-border-color': 'rgb(4, 5, 6)',
				'--ms-card-backdrop-filter': 'blur(3px)',
			},
			async () => {
				await expect(readStyle(card, 'background-color')).toBe('rgb(1, 2, 3)');
				await expect(readStyle(card, 'border-top-color')).toBe('rgb(4, 5, 6)');
				await expect(readStyle(card, 'backdrop-filter')).toBe('blur(3px)');
			}
		);
	},
};

export const CardHooksFollowALocalSemanticToken: Story = {
	parameters: ARBITRARY_TEST_COLOURS,
	render: () => (
		<div className="[--ms-color-surface:rgb(9,8,7)] [--ms-color-border:rgb(3,2,1)]">
			<Card>Body</Card>
		</div>
	),
	play: async ({ canvasElement }) => {
		const card = within(canvasElement).getByText('Body');
		await expect(readStyle(card, 'background-color')).toBe('rgb(9, 8, 7)');
		await expect(readStyle(card, 'border-top-color')).toBe('rgb(3, 2, 1)');
	},
};

function CardWithFixedChild() {
	return (
		<div style={{ paddingLeft: OFFSET_PX, paddingTop: OFFSET_PX }}>
			<Card>
				<span
					data-testid="fixed-child"
					style={{ position: 'fixed', top: 0, left: 0 }}
				>
					Pinned
				</span>
			</Card>
		</div>
	);
}

export const CardIsNoContainingBlockByDefault: Story = {
	render: () => <CardWithFixedChild />,
	play: async ({ canvasElement }) => {
		const child = within(canvasElement).getByTestId('fixed-child');
		await expect(
			readStyle(child.parentElement as Element, 'backdrop-filter')
		).toBe('none');
		await expect(child.getBoundingClientRect().left).toBe(0);
		await expect(child.getBoundingClientRect().top).toBe(0);
		await withTokens({ '--ms-card-backdrop-filter': 'blur(3px)' }, () =>
			expect(child.getBoundingClientRect().left).toBeGreaterThan(0)
		);
	},
};
