import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';

import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { THEME_TOGGLE_STATES } from '#components/theme_toggle/theme_toggle.states';
import { useThemeStore } from '#stores/theme_store/theme_store';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';
import type { Theme } from '#types/theme';

const meta = {
	title: 'Components/ThemeToggle/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={THEME_TOGGLE_STATES}
			render={(props) => <ThemeToggle {...props} />}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, THEME_TOGGLE_STATES),
};

function ThemeToggleWithTheme({ theme }: Readonly<{ theme: Theme }>) {
	useEffect(() => {
		const { theme: previousTheme, setTheme } = useThemeStore.getState();
		setTheme(theme);
		return () => setTheme(previousTheme);
	}, [theme]);

	return <ThemeToggle />;
}

export const LightTheme: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: { styleCheck: { conditions: [{}] } },
	render: () => <ThemeToggleWithTheme theme="light" />,
};

export const DarkTheme: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: { styleCheck: { conditions: [{}] } },
	render: () => <ThemeToggleWithTheme theme="dark" />,
};
