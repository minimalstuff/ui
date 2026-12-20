import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useFocusContentOnNavigation } from '#site/routing/use_focus_content_on_navigation.ts';

const Page = ({ pageKey }: { readonly pageKey: string }) => {
	useFocusContentOnNavigation(pageKey);
	return <main id="content" tabIndex={-1} />;
};

describe('useFocusContentOnNavigation', () => {
	it('should leave focus alone on the first page and move it on the next', () => {
		vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
		const { rerender } = render(<Page pageKey="button" />);
		expect(document.activeElement).toBe(document.body);

		rerender(<Page pageKey="switch" />);

		expect(document.activeElement).toBe(screen.getByRole('main'));
	});
});
