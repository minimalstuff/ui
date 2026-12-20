import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SkipLink } from '#site/shell/skip_link.tsx';

describe('SkipLink', () => {
	it('should focus the content without rewriting the hash of the address', () => {
		window.history.replaceState(null, '', '#states');
		render(
			<>
				<SkipLink />
				<main id="content" tabIndex={-1} />
			</>
		);

		fireEvent.click(screen.getByRole('link', { name: 'Skip to content' }));

		expect(document.activeElement).toBe(screen.getByRole('main'));
		expect(window.location.hash).toBe('#states');
	});
});
