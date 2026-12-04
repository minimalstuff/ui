import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '#components/button/button';
import { Notice } from '#components/notice/notice';
import { NOTICE_STATES } from '#components/notice/notice.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Notice/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={NOTICE_STATES}
			render={({ hasAction, isDismissible, ...props }) => (
				<Notice
					{...props}
					onDismiss={isDismissible ? () => undefined : undefined}
					actions={
						hasAction ? (
							<Button size="sm" variant="outline" color="neutral">
								Review
							</Button>
						) : undefined
					}
				>
					2 changes need your attention.
				</Notice>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, NOTICE_STATES),
};
