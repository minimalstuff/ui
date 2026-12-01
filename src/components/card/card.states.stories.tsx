import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '#components/button/button';
import { Card } from '#components/card/card';
import { CARD_STATES } from '#components/card/card.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Card/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={CARD_STATES}
			render={({ hasDescription, hasActions, ...props }) => (
				<Card
					{...props}
					description={hasDescription ? 'Card description' : undefined}
					actions={hasActions ? <Button size="sm">Edit</Button> : undefined}
				>
					Card content
				</Card>
			)}
		/>
	),
	play: ({ canvasElement }) => expectStatesRendered(canvasElement, CARD_STATES),
};
