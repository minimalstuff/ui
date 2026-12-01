import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ReactNode } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { deriveSheet } from 'virtual:ms-theme-sheets';

import { Button } from '#components/button/button';
import { Tooltip } from '#components/tooltip/tooltip';
import { getPortalScope, waitForOverlayOpen } from '#storybook/play_helpers';

const DERIVE_STYLE_ATTRIBUTE = 'data-ms-story-derive';
const LOCAL_PRIMARY = 'oklch(45% 0.17 150)';
const LOCAL_INVERSE = 'oklch(35% 0.1 150)';
const PRIMARY_INK = '--ms-color-primary-ink';
const INVERSE_SURFACE = '--ms-color-surface-inverse';

type ScopeTokens = Readonly<Record<string, string>>;

function installDeriveSheet(): () => void {
	const element = document.createElement('style');
	element.setAttribute(DERIVE_STYLE_ATTRIBUTE, '');
	element.textContent = deriveSheet;
	document.head.append(element);
	return () => element.remove();
}

function readToken(element: Element, name: string): string {
	return getComputedStyle(element).getPropertyValue(name).trim();
}

function applyScopeTokens(tokens: ScopeTokens) {
	return (element: HTMLElement | null) => {
		for (const [name, value] of Object.entries(tokens)) {
			element?.style.setProperty(name, value);
		}
	};
}

function Scope({
	tokens,
	label,
	children,
	...attributes
}: Readonly<
	{
		tokens: ScopeTokens;
		label: string;
		children: ReactNode;
	} & Record<`data-${string}`, string>
>) {
	return (
		<div
			ref={applyScopeTokens(tokens)}
			className="flex flex-col gap-3 rounded-lg border border-gray-300 p-4"
			{...attributes}
		>
			<p className="text-sm font-medium">{label}</p>
			{children}
		</div>
	);
}

function ButtonRow() {
	return (
		<div className="flex flex-wrap gap-2">
			<Button>Solid</Button>
			<Button variant="outline">Outline</Button>
			<Button variant="ghost">Ghost</Button>
			<Button variant="subtle">Subtle</Button>
		</div>
	);
}

function LocalScopes() {
	return (
		<div className="flex flex-col gap-4 p-4">
			<Scope
				label="data-ms-theme=primary with derive.css: the derived colours follow"
				tokens={{ '--ms-color-primary': LOCAL_PRIMARY }}
				data-ms-theme="primary"
				data-testid="scope-with-derive"
			>
				<ButtonRow />
			</Scope>
			<Scope
				label="The same scope without data-ms-theme: the derived colours stay frozen"
				tokens={{ '--ms-color-primary': LOCAL_PRIMARY }}
				data-testid="scope-without-derive"
			>
				<ButtonRow />
			</Scope>
		</div>
	);
}

function TooltipTrigger({ label }: Readonly<{ label: string }>) {
	return (
		<Tooltip content={`Hint of ${label}`}>
			<Button variant="outline" color="neutral">
				{label}
			</Button>
		</Tooltip>
	);
}

function PortalledSurfaces() {
	const applyScope = applyScopeTokens({ [INVERSE_SURFACE]: LOCAL_INVERSE });

	return (
		<div className="flex flex-col gap-4 p-4">
			<div
				ref={applyScope}
				data-testid="scope-outside"
				className="flex flex-col gap-3 rounded-lg border border-gray-300 p-4"
			>
				<p className="text-sm font-medium">
					The scope holds no landmark: the tooltip portals to the page body,
					outside it
				</p>
				<TooltipTrigger label="Outside" />
			</div>
			<section
				aria-label="Scoped region"
				ref={applyScope}
				data-testid="scope-inside"
				className="flex flex-col gap-3 rounded-lg border border-gray-300 p-4"
			>
				<p className="text-sm font-medium">
					The scope is a landmark: the tooltip portals into it
				</p>
				<TooltipTrigger label="Inside" />
			</section>
		</div>
	);
}

const meta = {
	title: 'Theme/Local scope',
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component:
					'A resolved token redefined on an element changes the components inside it. Derived colours follow only where `data-ms-theme` names the tone and `derive.css` is loaded; otherwise they keep the values of the global theme. A portalled surface leaves the scope unless the scope holds its portal target.',
			},
		},
	},
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const DerivedColours: Story = {
	render: () => <LocalScopes />,
	beforeEach: installDeriveSheet,
	parameters: {
		docs: {
			description: {
				story:
					'Both scopes redefine `--ms-color-primary` to the same green. Only the first one carries `data-ms-theme="primary"`, so only there do the hover, ink, border and soft colours follow. In the second the solid fill is green and the outline, ghost and subtle variants keep the default blue.',
			},
		},
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const withDerive = canvas.getByTestId('scope-with-derive');
		const withoutDerive = canvas.getByTestId('scope-without-derive');

		await expect(readToken(withDerive, PRIMARY_INK)).not.toBe(
			readToken(document.documentElement, PRIMARY_INK)
		);
		await expect(readToken(withoutDerive, PRIMARY_INK)).toBe(
			readToken(document.documentElement, PRIMARY_INK)
		);
	},
};

async function showTooltip(
	canvasElement: HTMLElement,
	name: string
): Promise<HTMLElement> {
	const canvas = within(canvasElement);
	await userEvent.hover(canvas.getByRole('button', { name }));
	const tooltip = await getPortalScope(canvasElement).findByRole('tooltip');
	await waitForOverlayOpen(tooltip);
	return tooltip;
}

async function hideTooltip(tooltip: HTMLElement): Promise<void> {
	await userEvent.keyboard('{Escape}');
	await waitFor(() => expect(tooltip).not.toBeInTheDocument());
}

export const PortalledSurfacesInAndOutOfScope: Story = {
	render: () => <PortalledSurfaces />,
	parameters: {
		docs: {
			description: {
				story:
					"Both scopes redefine `--ms-color-surface-inverse`. The first holds no landmark, so its tooltip portals to the page body and keeps the global surface. The second is a landmark, so its tooltip portals into it and takes the scope's surface. A menu or a popover would escape both, since they portal into the closest dialog only.",
			},
		},
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const outside = canvas.getByTestId('scope-outside');
		const inside = canvas.getByTestId('scope-inside');
		const rootSurface = readToken(document.documentElement, INVERSE_SURFACE);

		const outsideTooltip = await showTooltip(canvasElement, 'Outside');
		await expect(outside.contains(outsideTooltip)).toBe(false);
		await expect(readToken(outsideTooltip, INVERSE_SURFACE)).toBe(rootSurface);
		await hideTooltip(outsideTooltip);

		const insideTooltip = await showTooltip(canvasElement, 'Inside');
		await expect(inside.contains(insideTooltip)).toBe(true);
		await expect(readToken(insideTooltip, INVERSE_SURFACE)).toBe(LOCAL_INVERSE);
		await hideTooltip(insideTooltip);
	},
};
