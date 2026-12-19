import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import {
	createRef,
	useEffect,
	useRef,
	useState,
	type ReactElement,
} from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { Combobox } from '#components/combobox/combobox';
import { Drawer } from '#components/drawer/drawer';
import { clearModalStack } from '#components/modal/modal_stack';
import {
	installExitTransition,
	TEST_EXIT_SETTLE_MS,
} from '#components/shared/exit_test_style';
import {
	SidePanel,
	type SidePanelProps,
} from '#components/side_panel/side_panel';
import { FRENCH_UI_LABELS } from '#components/ui_provider/french_ui_labels';
import { UIProvider } from '#components/ui_provider/ui_provider';

type PanelOverrides = Partial<SidePanelProps>;

function buildPanel(overrides: PanelOverrides = {}): ReactElement {
	return (
		<SidePanel
			isOpen
			onClose={vi.fn<() => void>()}
			title="Details"
			{...overrides}
		>
			<button type="button">Inside</button>
		</SidePanel>
	);
}

function renderPage(overrides: PanelOverrides = {}) {
	const onClose = vi.fn<() => void>();
	const merged = { onClose, ...overrides };
	const view = render(
		<>
			<button type="button">Outside</button>
			<main>Page</main>
			{buildPanel(merged)}
		</>
	);
	const rerenderPanel = (next: PanelOverrides) =>
		view.rerender(
			<>
				<button type="button">Outside</button>
				<main>Page</main>
				{buildPanel({ ...merged, ...next })}
			</>
		);
	return { onClose, rerenderPanel, ...view };
}

beforeEach(() => {
	clearModalStack();
});

afterEach(() => {
	vi.useRealTimers();
});

describe('SidePanel', () => {
	test('should expose a complementary landmark named by its title', () => {
		renderPage();
		expect(
			screen.getByRole('complementary', { name: 'Details' })
		).toBeInTheDocument();
	});

	test('should render nothing when closed', () => {
		renderPage({ isOpen: false });
		expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
	});

	test('should flag its state with data-state', () => {
		const { rerenderPanel } = renderPage();
		const panel = screen.getByRole('complementary');
		expect(panel).toHaveAttribute('data-state', 'open');

		rerenderPanel({ isOpen: false });
		expect(panel).toHaveAttribute('data-state', 'closed');
	});

	test('should unmount after the exit duration', () => {
		vi.useFakeTimers();
		const { rerenderPanel } = renderPage();

		rerenderPanel({ isOpen: false });
		act(() => {
			vi.advanceTimersByTime(TEST_EXIT_SETTLE_MS);
		});

		expect(
			screen.queryByRole('complementary', { hidden: true })
		).not.toBeInTheDocument();
	});

	test('should take its column at once when open on the first render', () => {
		renderPage();

		expect(screen.getByRole('complementary')).not.toHaveClass(
			'ms-side-panel-collapsed-xl'
		);
	});

	test('should start from an empty column when it reopens after a close', () => {
		const { rerenderPanel } = renderPage();

		rerenderPanel({ isOpen: false });
		rerenderPanel({ isOpen: true });

		expect(screen.getByRole('complementary')).toHaveClass(
			'ms-side-panel-collapsed-xl'
		);
	});

	test('should have no axe violations', async () => {
		renderPage({ footer: <button type="button">Send</button> });
		expect(await axe(document.body)).toHaveNoViolations();
	});

	test('should call onClose from the collapse button, named by the default label', () => {
		const { onClose } = renderPage();
		fireEvent.click(screen.getByRole('button', { name: 'Collapse panel' }));
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	test('should name the collapse button from collapseLabel', () => {
		renderPage({ collapseLabel: 'Hide details' });
		expect(
			screen.getByRole('button', { name: 'Hide details' })
		).toBeInTheDocument();
	});

	test('should name the collapse button from the provider labels', () => {
		render(<UIProvider labels={FRENCH_UI_LABELS}>{buildPanel()}</UIProvider>);
		expect(
			screen.getByRole('button', { name: 'Replier le panneau' })
		).toBeInTheDocument();
	});

	test('should draw the collapse button from collapseIcon instead of the chevron', () => {
		renderPage({ collapseIcon: 'i-test-collapse' });
		const button = screen.getByRole('button', { name: 'Collapse panel' });
		expect(button.querySelector('.i-test-collapse')).toBeInTheDocument();
		expect(button.querySelector('.ms-icon-chevron-right')).toBeNull();
	});

	test('should draw a chevron toward its side when collapseIcon is absent', () => {
		renderPage({ side: 'left' });
		const button = screen.getByRole('button', { name: 'Collapse panel' });
		expect(button.querySelector('.ms-icon-chevron-left')).toBeInTheDocument();
	});

	test('should render the actions and the footer', () => {
		renderPage({
			actions: <span>2 to review</span>,
			footer: <button type="button">Send</button>,
		});
		expect(screen.getByText('2 to review')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument();
	});

	test('should not call onClose when the page outside is clicked', () => {
		const { onClose } = renderPage();
		fireEvent.mouseDown(screen.getByRole('main'));
		fireEvent.click(screen.getByRole('main'));
		fireEvent.click(screen.getByRole('button', { name: 'Outside' }));
		expect(onClose).not.toHaveBeenCalled();
	});

	test('should let Tab leave the panel', () => {
		renderPage();
		const inside = screen.getByRole('button', { name: 'Inside' });
		inside.focus();
		const wasPrevented = !fireEvent.keyDown(inside, { key: 'Tab' });
		expect(wasPrevented).toBe(false);
	});
});

describe('SidePanel focus on open', () => {
	test('should not move focus when it opens on mount without focusOnOpen', () => {
		const outside = document.createElement('button');
		document.body.append(outside);
		outside.focus();

		renderPage();

		expect(outside).toHaveFocus();
		outside.remove();
	});

	test('should not move focus when isOpen turns true without focusOnOpen', () => {
		const { rerenderPanel } = renderPage({ isOpen: false });
		screen.getByRole('button', { name: 'Outside' }).focus();

		rerenderPanel({ isOpen: true });

		expect(screen.getByRole('button', { name: 'Outside' })).toHaveFocus();
	});

	test('should focus the heading when isOpen turns true with focusOnOpen', () => {
		const { rerenderPanel } = renderPage({ isOpen: false });

		rerenderPanel({ isOpen: true, focusOnOpen: true });

		expect(screen.getByRole('heading', { name: 'Details' })).toHaveFocus();
	});

	test('should focus initialFocusRef when given with focusOnOpen', () => {
		const initialFocusRef = createRef<HTMLButtonElement>();
		render(
			<SidePanel
				isOpen
				onClose={vi.fn<() => void>()}
				title="Details"
				focusOnOpen
				initialFocusRef={initialFocusRef}
			>
				<button ref={initialFocusRef} type="button">
					Start here
				</button>
			</SidePanel>
		);
		expect(screen.getByRole('button', { name: 'Start here' })).toHaveFocus();
	});
});

describe('SidePanel focus on close', () => {
	test('should return focus to returnFocusRef when focus was inside', () => {
		const returnFocusRef = createRef<HTMLButtonElement>();
		const view = renderPage({ focusOnOpen: true, returnFocusRef });
		const target = document.createElement('button');
		document.body.append(target);
		returnFocusRef.current = target;
		expect(screen.getByRole('heading', { name: 'Details' })).toHaveFocus();

		view.rerenderPanel({ isOpen: false });

		expect(target).toHaveFocus();
		target.remove();
	});

	test('should return focus to the opener when there is no returnFocusRef', () => {
		const opener = document.createElement('button');
		document.body.append(opener);
		opener.focus();
		const view = renderPage({ isOpen: false });
		view.rerenderPanel({ isOpen: true, focusOnOpen: true });
		expect(screen.getByRole('heading', { name: 'Details' })).toHaveFocus();

		view.rerenderPanel({ isOpen: false });

		expect(opener).toHaveFocus();
		opener.remove();
	});

	test('should return focus to main when the opener is gone', () => {
		const opener = document.createElement('button');
		document.body.append(opener);
		opener.focus();
		const view = renderPage({ isOpen: false });
		view.rerenderPanel({ isOpen: true, focusOnOpen: true });
		opener.remove();

		view.rerenderPanel({ isOpen: false });

		expect(screen.getByRole('main')).toHaveFocus();
	});

	test('should leave focus alone on a later close once focus was moved out', () => {
		const opener = document.createElement('button');
		document.body.append(opener);
		const view = renderPage({
			focusOnOpen: true,
			returnFocusRef: { current: opener },
		});
		view.rerenderPanel({ isOpen: false });
		expect(opener).toHaveFocus();
		view.rerenderPanel({ isOpen: true, focusOnOpen: false });
		const outside = screen.getByRole('button', { name: 'Outside' });
		outside.focus();

		view.rerenderPanel({ isOpen: false });

		expect(outside).toHaveFocus();
		opener.remove();
	});

	test('should leave focus alone when a press inside the panel was followed by focus on a page control', () => {
		const view = renderPage();
		fireEvent.pointerDown(screen.getByRole('heading', { name: 'Details' }));
		const outside = screen.getByRole('button', { name: 'Outside' });
		outside.focus();

		view.rerenderPanel({ isOpen: false });

		expect(outside).toHaveFocus();
	});

	test('should leave focus where the app moves it while the panel closes', () => {
		function BlockingHeading({ isShown }: Readonly<{ isShown: boolean }>) {
			const headingRef = useRef<HTMLHeadingElement>(null);
			useEffect(() => {
				if (isShown) headingRef.current?.focus();
			}, [isShown]);
			return (
				<h1 ref={headingRef} tabIndex={-1}>
					Update required
				</h1>
			);
		}
		const buildPage = (isOpen: boolean) => (
			<>
				<BlockingHeading isShown={!isOpen} />
				{buildPanel({ isOpen, focusOnOpen: true })}
			</>
		);
		const view = render(buildPage(true));

		view.rerender(buildPage(false));

		expect(
			screen.getByRole('heading', { name: 'Update required' })
		).toHaveFocus();
	});

	test('should leave focus alone when it was outside the panel', () => {
		const view = renderPage();
		const outside = screen.getByRole('button', { name: 'Outside' });
		outside.focus();

		view.rerenderPanel({ isOpen: false });

		expect(outside).toHaveFocus();
	});
});

describe('SidePanel Escape', () => {
	test('should call onClose when Escape is pressed inside', () => {
		const { onClose } = renderPage();
		fireEvent.keyDown(screen.getByRole('button', { name: 'Inside' }), {
			key: 'Escape',
		});
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	test('should ignore Escape that was already handled', () => {
		const { onClose } = renderPage();
		const inside = screen.getByRole('button', { name: 'Inside' });
		inside.addEventListener('keydown', (event) => event.preventDefault());
		fireEvent.keyDown(inside, { key: 'Escape' });
		expect(onClose).not.toHaveBeenCalled();
	});

	test('should ignore Escape pressed while composing text', () => {
		const { onClose } = renderPage();
		fireEvent.keyDown(screen.getByRole('button', { name: 'Inside' }), {
			key: 'Escape',
			isComposing: true,
		});
		expect(onClose).not.toHaveBeenCalled();
	});

	test('should ignore Escape pressed outside the panel', () => {
		const { onClose } = renderPage();
		fireEvent.keyDown(screen.getByRole('button', { name: 'Outside' }), {
			key: 'Escape',
		});
		expect(onClose).not.toHaveBeenCalled();
	});

	test('should close only the drawer when Escape is pressed in a drawer inside the panel', () => {
		const onPanelClose = vi.fn<() => void>();
		const onDrawerClose = vi.fn<() => void>();
		render(
			<SidePanel isOpen onClose={onPanelClose} title="Details">
				<Drawer isOpen onClose={onDrawerClose} title="Details">
					<button type="button">Drawer button</button>
				</Drawer>
			</SidePanel>
		);

		fireEvent.keyDown(screen.getByRole('button', { name: 'Drawer button' }), {
			key: 'Escape',
		});

		expect(onDrawerClose).toHaveBeenCalledTimes(1);
		expect(onPanelClose).not.toHaveBeenCalled();
	});

	test('should only close the listbox when Escape is pressed in an open combobox inside the panel', () => {
		const onPanelClose = vi.fn<() => void>();
		render(
			<SidePanel isOpen onClose={onPanelClose} title="Details">
				<Combobox
					label="Fruit"
					options={[{ value: 'apple', label: 'Apple' }]}
				/>
			</SidePanel>
		);
		const input = screen.getByRole('combobox', { name: 'Fruit' });
		fireEvent.keyDown(input, { key: 'ArrowDown' });
		expect(screen.getByRole('listbox')).toBeInTheDocument();

		fireEvent.keyDown(input, { key: 'Escape' });

		expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
		expect(onPanelClose).not.toHaveBeenCalled();
	});

	test('should close the panel when Escape is pressed in a closed combobox inside it', () => {
		const onPanelClose = vi.fn<() => void>();
		render(
			<SidePanel isOpen onClose={onPanelClose} title="Details">
				<Combobox
					label="Fruit"
					options={[{ value: 'apple', label: 'Apple' }]}
				/>
			</SidePanel>
		);

		fireEvent.keyDown(screen.getByRole('combobox', { name: 'Fruit' }), {
			key: 'Escape',
		});

		expect(onPanelClose).toHaveBeenCalledTimes(1);
	});

	test('should not close while a modal is open even if the key reaches the panel', () => {
		const onPanelClose = vi.fn<() => void>();
		function Page() {
			const [isDrawerOpen] = useState(true);
			return (
				<SidePanel isOpen onClose={onPanelClose} title="Details">
					<button type="button">Inside</button>
					<Drawer isOpen={isDrawerOpen} onClose={vi.fn<() => void>()} title="D">
						Body
					</Drawer>
				</SidePanel>
			);
		}
		render(<Page />);

		fireEvent.keyDown(screen.getByRole('button', { name: 'Inside' }), {
			key: 'Escape',
		});

		expect(onPanelClose).not.toHaveBeenCalled();
	});
});

beforeEach(() => installExitTransition());
