import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { Kbd } from '#components/kbd/kbd';
import {
	MenuItem,
	type MenuItemButtonProps,
	type MenuItemLinkProps,
} from '#components/menu_item/menu_item';

const meta = {
	title: 'Components/MenuItem',
	component: MenuItem,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		icon: {
			control: 'text',
			description: 'UnoCSS icon class (e.g. i-mdi-pencil)',
		},
		danger: {
			control: 'boolean',
		},
		disabled: {
			control: 'boolean',
		},
		unstyled: {
			control: 'boolean',
		},
		radius: {
			control: 'select',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
	},
	args: {
		children: 'Move up',
		onClick: () => {},
	},
	decorators: [
		(Story) => (
			<div
				className="w-48 rounded-md border border-gray-200 py-1 shadow-sm dark:border-gray-700"
				role="menu"
				aria-label="Actions"
			>
				<Story />
			</div>
		),
	],
} satisfies Meta<MenuItemButtonProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcon: Story = {
	args: {
		icon: 'i-mdi-pencil',
	},
};

export const Danger: Story = {
	args: {
		icon: 'i-mdi-delete',
		danger: true,
		children: 'Delete',
	},
};

export const Disabled: Story = {
	args: {
		icon: 'i-mdi-arrow-up',
		disabled: true,
	},
};

export const WithTrailingShortcut: Story = {
	args: {
		children: 'Shortcuts',
		icon: 'i-mdi-keyboard',
		trailing: <Kbd size="xs">⌘K</Kbd>,
	},
};

export const WithTrailingValue: Story = {
	args: {
		children: 'Theme',
		icon: 'i-mdi-palette',
		trailing: 'Dark',
	},
};

export const SelectedWithTrailing: Story = {
	args: {
		children: 'Dark',
		icon: 'i-mdi-weather-night',
		trailing: <Kbd size="xs">⌘D</Kbd>,
		selected: true,
	},
};

export const Selected: Story = {
	args: {
		children: 'Dark',
		icon: 'i-mdi-weather-night',
		selected: true,
	},
};

export const NotSelected: Story = {
	args: {
		children: 'Light',
		icon: 'i-mdi-white-balance-sunny',
		selected: false,
	},
};

function renderLink(linkProps: Readonly<MenuItemLinkProps>) {
	return <MenuItem {...linkProps} />;
}

export const AsLink: Story = {
	render: () =>
		renderLink({
			icon: 'i-mdi-cog',
			href: '/settings',
			children: 'Settings',
		}),
};

export const AsExternalLink: Story = {
	render: () =>
		renderLink({
			icon: 'i-mdi-open-in-new',
			href: 'https://example.com',
			target: '_blank',
			children: 'Documentation',
		}),
};

export const DisabledLink: Story = {
	render: () =>
		renderLink({
			icon: 'i-mdi-cog',
			href: '/settings',
			disabled: true,
			children: 'Settings',
		}),
};

export const Unstyled: Story = {
	args: {
		unstyled: true,
		icon: 'i-mdi-pencil',
		className:
			'rounded-lg bg-indigo-950 px-4 py-2 text-sm text-white hover:bg-indigo-800 focus-visible:bg-indigo-800',
	},
};

export const UnstyledItemKeepsOnlyItsOwnClasses: Story = {
	...Unstyled,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const item = within(canvasElement).getByRole('menuitem', {
			name: 'Move up',
		});

		await expect(item).toHaveClass('bg-indigo-950');
		await expect(item).not.toHaveClass('ms-px-3');
	},
};

export const Rounded: Story = {
	args: {
		radius: 'lg',
	},
};
