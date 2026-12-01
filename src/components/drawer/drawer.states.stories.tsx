import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';

import { Button } from '#components/button/button';
import { Drawer } from '#components/drawer/drawer';
import { DRAWER_STATES } from '#components/drawer/drawer.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const OPEN_DIALOGS_SELECTOR = '[aria-modal="true"][data-state="open"]';
const DIALOGS_OPEN_TIMEOUT_MS = 10_000;

type DrawerStateProps = (typeof DRAWER_STATES.states)[number]['props'];

function ignoreClose(): void {}

function OpenedDrawer({ state }: Readonly<{ state: DrawerStateProps }>) {
	const { label, hasFooter = false, isDismissible = true, ...defaults } = state;

	return (
		<>
			<span className="text-xs">opens a drawer</span>
			<Drawer
				{...defaults}
				isOpen
				onClose={ignoreClose}
				title={label}
				dismissible={isDismissible}
				footer={hasFooter ? <Button>Save</Button> : undefined}
			>
				<p>Content of the drawer.</p>
			</Drawer>
		</>
	);
}

const meta = {
	title: 'Components/Drawer/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={DRAWER_STATES}
			render={(state) => <OpenedDrawer state={state} />}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, DRAWER_STATES);
		await waitFor(
			() =>
				expect(document.querySelectorAll(OPEN_DIALOGS_SELECTOR)).toHaveLength(
					DRAWER_STATES.states.length
				),
			{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
		);
	},
};
