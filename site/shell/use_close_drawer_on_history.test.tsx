import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import { SideNav } from '#site/shell/side_nav.tsx';

function mockNarrowScreen(): void {
	vi.stubGlobal('matchMedia', () => ({
		matches: false,
		addEventListener: () => undefined,
		removeEventListener: () => undefined,
	}));
}

const Navigation = () => (
	<SidebarProvider isOpen={false} onOpenChange={() => undefined}>
		<SidebarToggle />
		<SideNav sections={[]} currentPageId={undefined} currentSlug={undefined} />
	</SidebarProvider>
);

describe('useCloseDrawerOnHistory', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('should close the drawer of a narrow screen when the reader goes back', () => {
		mockNarrowScreen();
		render(<Navigation />);
		const toggle = screen.getByRole('button', { expanded: false });
		fireEvent.click(toggle);
		expect(toggle.getAttribute('aria-expanded')).toBe('true');

		act(() => {
			window.dispatchEvent(new PopStateEvent('popstate'));
		});

		expect(toggle.getAttribute('aria-expanded')).toBe('false');
	});
});
