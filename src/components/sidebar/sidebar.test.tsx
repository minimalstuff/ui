import { act, fireEvent, render, screen } from '@testing-library/react';
import { type ReactNode, useEffect, useState } from 'react';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { Sidebar, type SidebarProps } from '#components/sidebar/sidebar';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import { useSidebar } from '#components/sidebar/use_sidebar';

type PageProps = Partial<SidebarProps> & {
	initiallyOpen?: boolean;
	onOpenChange?: (isOpen: boolean) => void;
	/** Rendered inside the provider, outside the sidebar. */
	aside?: ReactNode;
};

function noop() {}

/** What `getClientRects` answers for an element on screen: happy-dom has no layout. */
const RENDERED_RECTS = Object.assign([new DOMRect()], {
	item: () => new DOMRect(),
});

function SidebarState() {
	const { isOverlay, isCollapsed, collapsedMode, toggle, close } = useSidebar();
	return (
		<>
			<output>{`${isOverlay} ${isCollapsed} ${collapsedMode}`}</output>
			<button type="button" onClick={toggle}>
				Fold
			</button>
			<button type="button" onClick={close}>
				Shut
			</button>
		</>
	);
}

function Page({
	initiallyOpen = true,
	onOpenChange = noop,
	children,
	aside,
	...props
}: Readonly<PageProps>) {
	const [isOpen, setIsOpen] = useState(initiallyOpen);
	const changeOpen = (nextIsOpen: boolean) => {
		setIsOpen(nextIsOpen);
		onOpenChange(nextIsOpen);
	};

	return (
		<SidebarProvider isOpen={isOpen} onOpenChange={changeOpen}>
			<SidebarToggle />
			{aside}
			<Sidebar label="Main" {...props}>
				<a href="#docs">Docs</a>
				<SidebarState />
				{children}
			</Sidebar>
			<main>
				<input aria-label="Search" />
			</main>
		</SidebarProvider>
	);
}

/** An app that closes the sidebar after its own navigations, as `close` is documented. */
function CloseOnNavigation() {
	const { close } = useSidebar();
	useEffect(() => {
		close();
	}, [close]);
	return null;
}

/** Stubs the media queries of the breakpoint, so a test picks the screen width and can change it. */
function stubScreen(isWide: boolean) {
	const listeners = new Set<() => void>();
	let matches = isWide;
	vi.stubGlobal('matchMedia', () => ({
		get matches() {
			return matches;
		},
		addEventListener: (_: string, listener: () => void) =>
			listeners.add(listener),
		removeEventListener: (_: string, listener: () => void) =>
			listeners.delete(listener),
	}));
	return {
		resize(nextIsWide: boolean) {
			matches = nextIsWide;
			act(() => listeners.forEach((listener) => listener()));
		},
	};
}

function getToggle(): HTMLElement {
	return screen.getByRole('button', { name: /navigation$/ });
}

afterEach(() => {
	vi.unstubAllGlobals();
});

describe('Sidebar in the page', () => {
	test('should name the column and tie the toggle to it', () => {
		render(<Page />);

		const column = screen.getByRole('navigation', { name: 'Main' });
		const toggle = screen.getByRole('button', { name: 'Hide navigation' });
		expect(toggle).toHaveAttribute('aria-expanded', 'true');
		expect(toggle).toHaveAttribute('aria-controls', column.id);
	});

	test('should render the column with the element of as', () => {
		render(<Page as="aside" />);

		expect(
			screen.getByRole('complementary', { name: 'Main' })
		).toBeInTheDocument();
	});

	test('should keep the collapsed column mounted and inert', () => {
		const onOpenChange = vi.fn<(isOpen: boolean) => void>();
		render(<Page onOpenChange={onOpenChange} />);

		fireEvent.click(getToggle());

		const column = screen.getByRole('navigation', {
			name: 'Main',
			hidden: true,
		});
		expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
		expect(column).toHaveAttribute('inert');
		expect(screen.getByText('Docs')).toBeInTheDocument();
		expect(
			screen.getByRole('button', { name: 'Show navigation' })
		).toHaveAttribute('aria-expanded', 'false');
	});

	test('should move focus to the toggle when the column holding it collapses', () => {
		render(<Page />);
		const fold = screen.getByRole('button', { name: 'Fold' });
		fold.focus();

		fireEvent.click(fold);

		expect(getToggle()).toHaveFocus();
	});

	test('should leave focus alone when it is outside the collapsing column', () => {
		render(<Page />);
		const search = screen.getByRole('textbox', { name: 'Search' });
		search.focus();

		fireEvent.click(screen.getByRole('button', { name: 'Fold' }));

		expect(search).toHaveFocus();
	});

	test('should report its state to the app and ignore close', () => {
		const onOpenChange = vi.fn<(isOpen: boolean) => void>();
		render(<Page onOpenChange={onOpenChange} />);

		fireEvent.click(screen.getByRole('button', { name: 'Shut' }));

		expect(screen.getByText('false false hidden')).toBeInTheDocument();
		expect(onOpenChange).not.toHaveBeenCalled();
	});

	test('should offer no resize handle without onWidthChange', () => {
		render(<Page />);

		expect(screen.queryByRole('separator')).not.toBeInTheDocument();
	});

	test('should move focus to the toggle when it collapses from the resize handle', () => {
		render(<Page onWidthChange={noop} />);
		screen.getByRole('separator').focus();

		act(() => screen.getByRole('button', { name: 'Fold' }).click());

		expect(getToggle()).toHaveFocus();
	});
});

describe('Sidebar over the page', () => {
	async function openOverlay(): Promise<HTMLElement> {
		fireEvent.click(getToggle());
		return screen.findByRole('dialog', { name: 'Main' });
	}

	test('should start closed whatever the state of the app', () => {
		stubScreen(false);

		render(<Page initiallyOpen />);

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		expect(getToggle()).toHaveAttribute('aria-expanded', 'false');
		expect(getToggle()).not.toHaveAttribute('aria-controls');
	});

	test('should stay open when an effect of the app depends on close', async () => {
		stubScreen(false);
		render(<Page aside={<CloseOnNavigation />} />);

		await openOverlay();

		expect(getToggle()).toHaveAttribute('aria-expanded', 'true');
	});

	test('should open as a dialog that holds the children once', async () => {
		stubScreen(false);
		const onOpenChange = vi.fn<(isOpen: boolean) => void>();
		render(<Page initiallyOpen={false} onOpenChange={onOpenChange} />);

		const dialog = await openOverlay();

		expect(screen.getAllByText('Docs')).toHaveLength(1);
		expect(dialog).toContainElement(screen.getByText('Docs'));
		expect(getToggle()).toHaveAttribute('aria-controls', dialog.id);
		expect(screen.getByText('true false hidden')).toBeInTheDocument();
		expect(onOpenChange).not.toHaveBeenCalled();
	});

	test.each(['Docs', 'Shut', 'Fold'])(
		'should close on a click on %s',
		async (name) => {
			stubScreen(false);
			render(<Page />);
			await openOverlay();

			fireEvent.click(screen.getByText(name));

			expect(getToggle()).toHaveAttribute('aria-expanded', 'false');
		}
	);

	test('should stay open when a link opens in another tab', async () => {
		stubScreen(false);
		render(<Page />);
		await openOverlay();

		fireEvent.click(screen.getByText('Docs'), { ctrlKey: true });

		expect(getToggle()).toHaveAttribute('aria-expanded', 'true');
	});

	test('should keep focus on the toggle when the screen widens under it', async () => {
		const media = stubScreen(false);
		render(<Page />);
		await openOverlay();
		screen.getByText('Docs').focus();

		await act(async () => media.resize(true));

		expect(getToggle()).toHaveFocus();
	});

	test('should move focus to the toggle when the screen narrows under the column', async () => {
		const media = stubScreen(true);
		render(<Page />);
		screen.getByText('Docs').focus();

		await act(async () => media.resize(false));

		expect(getToggle()).toHaveFocus();
	});

	test('should move focus to the toggle when the screen narrows under the resize handle', async () => {
		const media = stubScreen(true);
		render(<Page onWidthChange={noop} />);
		screen.getByRole('separator').focus();

		await act(async () => media.resize(false));

		expect(getToggle()).toHaveFocus();
	});

	test('should leave focus alone when it was outside the sidebar as the screen changes', async () => {
		const media = stubScreen(true);
		render(<Page />);
		// happy-dom has no layout: say the link is rendered when it loses focus.
		const link = screen.getByText('Docs');
		vi.spyOn(link, 'getClientRects').mockReturnValue(RENDERED_RECTS);
		link.focus();
		screen.getByRole('textbox', { name: 'Search' }).focus();

		await act(async () => media.resize(false));

		expect(screen.getByRole('textbox', { name: 'Search' })).toHaveFocus();
	});

	test('should close when the screen becomes wide, and stay closed back', async () => {
		const media = stubScreen(false);
		render(<Page />);
		await openOverlay();

		media.resize(true);
		media.resize(false);

		expect(getToggle()).toHaveAttribute('aria-expanded', 'false');
	});
});

describe('Sidebar without a provider', () => {
	test.each([
		[
			'Sidebar',
			<Sidebar key="sidebar" label="Main">
				Body
			</Sidebar>,
		],
		['SidebarToggle', <SidebarToggle key="toggle" />],
	])('should throw for %s', (_, element) => {
		vi.spyOn(console, 'error').mockImplementation(noop);

		expect(() => render(element)).toThrow('SidebarProvider');
		vi.restoreAllMocks();
	});
});

describe('Sidebar that narrows', () => {
	test('should tell its mode to what sits outside of it', () => {
		render(<Page collapsed="icons" aside={<SidebarState />} />);

		const [outsideState] = screen.getAllByRole('status');
		expect(outsideState).toHaveTextContent('false false icons');
		expect(getToggle()).toHaveAccessibleName('Collapse navigation');
	});

	test('should name the toggle after expanding once collapsed', () => {
		render(<Page collapsed="rail" initiallyOpen={false} />);

		expect(getToggle()).toHaveAccessibleName('Expand navigation');
	});
});
