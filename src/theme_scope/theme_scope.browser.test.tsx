import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ReactNode } from 'react';
import { deriveSheet } from 'virtual:ms-theme-sheets';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Button } from '#components/button/button';
import { Tooltip } from '#components/tooltip/tooltip';
import { waitForOverlayOpen } from '#testing/play_helpers.ts';

const DERIVE_STYLE_ATTRIBUTE = 'data-ms-test-derive';
const LOCAL_PRIMARY = 'oklch(45% 0.17 150)';
const LOCAL_INVERSE = 'oklch(35% 0.1 150)';
const PRIMARY_INK = '--ms-color-primary-ink';
const INVERSE_SURFACE = '--ms-color-surface-inverse';

type ScopeTokens = Readonly<Record<string, string>>;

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
	testId,
	themeTone,
	children,
}: Readonly<{
	tokens: ScopeTokens;
	testId: string;
	themeTone?: string;
	children: ReactNode;
}>) {
	return (
		<div
			ref={applyScopeTokens(tokens)}
			data-testid={testId}
			data-ms-theme={themeTone}
		>
			{children}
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

async function showTooltip(name: string): Promise<HTMLElement> {
	const user = userEvent.setup();
	await user.hover(screen.getByRole('button', { name }));
	const tooltip = await screen.findByRole('tooltip');
	await waitForOverlayOpen(tooltip);
	return tooltip;
}

async function hideTooltip(tooltip: HTMLElement): Promise<void> {
	const user = userEvent.setup();
	await user.keyboard('{Escape}');
	await waitFor(() => expect(tooltip).not.toBeInTheDocument());
}

describe('local theme scope', () => {
	beforeEach(() => {
		const element = document.createElement('style');
		element.setAttribute(DERIVE_STYLE_ATTRIBUTE, '');
		element.textContent = deriveSheet;
		document.head.append(element);
	});

	afterEach(() => {
		document.querySelector(`[${DERIVE_STYLE_ATTRIBUTE}]`)?.remove();
	});

	it('should derive the colours of a scope that names its tone with data-ms-theme', () => {
		render(
			<Scope
				tokens={{ '--ms-color-primary': LOCAL_PRIMARY }}
				themeTone="primary"
				testId="scope-with-derive"
			>
				<Button>Solid</Button>
			</Scope>
		);

		expect(
			readToken(screen.getByTestId('scope-with-derive'), PRIMARY_INK)
		).not.toBe(readToken(document.documentElement, PRIMARY_INK));
	});

	it('should keep the derived colours of the global theme in a scope without data-ms-theme', () => {
		render(
			<Scope
				tokens={{ '--ms-color-primary': LOCAL_PRIMARY }}
				testId="scope-without-derive"
			>
				<Button>Solid</Button>
			</Scope>
		);

		expect(
			readToken(screen.getByTestId('scope-without-derive'), PRIMARY_INK)
		).toBe(readToken(document.documentElement, PRIMARY_INK));
	});

	it('should keep the global surface on a tooltip portalled outside a scope that holds no landmark', async () => {
		render(
			<div
				ref={applyScopeTokens({ [INVERSE_SURFACE]: LOCAL_INVERSE })}
				data-testid="scope-outside"
			>
				<TooltipTrigger label="Outside" />
			</div>
		);
		const rootSurface = readToken(document.documentElement, INVERSE_SURFACE);

		const tooltip = await showTooltip('Outside');

		expect(screen.getByTestId('scope-outside').contains(tooltip)).toBe(false);
		expect(readToken(tooltip, INVERSE_SURFACE)).toBe(rootSurface);
		await hideTooltip(tooltip);
	});

	it('should take the surface of a scope that is a landmark for a tooltip portalled into it', async () => {
		render(
			<section
				aria-label="Scoped region"
				ref={applyScopeTokens({ [INVERSE_SURFACE]: LOCAL_INVERSE })}
				data-testid="scope-inside"
			>
				<TooltipTrigger label="Inside" />
			</section>
		);

		const tooltip = await showTooltip('Inside');

		expect(screen.getByTestId('scope-inside').contains(tooltip)).toBe(true);
		expect(readToken(tooltip, INVERSE_SURFACE)).toBe(LOCAL_INVERSE);
		await hideTooltip(tooltip);
	});
});
