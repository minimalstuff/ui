import type { Meta, StoryObj } from '@storybook/react-vite';

import { Alert } from '#components/alert/alert';
import { ALERT_STATES } from '#components/alert/alert.states';
import { ALERT_BUTTON_COLORS } from '#components/alert/alert_styles';
import { Button } from '#components/button/button';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Alert/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={ALERT_STATES}
			render={({
				hasTitle,
				hasActions,
				isDismissible,
				tone = 'info',
				...props
			}) => (
				<Alert
					{...props}
					tone={tone}
					title={hasTitle ? 'Heads up' : undefined}
					onDismiss={isDismissible ? () => undefined : undefined}
					actions={
						hasActions ? (
							<>
								<Button size="sm" color={ALERT_BUTTON_COLORS[tone]}>
									Confirm
								</Button>
								<Button
									size="sm"
									variant="outline"
									color={ALERT_BUTTON_COLORS[tone]}
								>
									Cancel
								</Button>
							</>
						) : undefined
					}
				>
					Something happened that you should know about.
				</Alert>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, ALERT_STATES),
};
