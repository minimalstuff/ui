import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconButton } from '#components/icon_button/icon_button';
import { Toolbar } from '#components/toolbar/toolbar';
import { TOOLBAR_STATES } from '#components/toolbar/toolbar.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Toolbar/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={TOOLBAR_STATES}
			render={(props) => (
				<Toolbar
					{...props}
					aria-label={`Formatting ${props.orientation ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
				>
					<IconButton icon="i-mdi-format-bold" aria-label="Bold" />
					<IconButton icon="i-mdi-format-italic" aria-label="Italic" />
					<IconButton icon="i-mdi-format-underline" aria-label="Underline" />
				</Toolbar>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, TOOLBAR_STATES),
};
