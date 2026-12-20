import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { WithHomeLinkExample } from '#components/app_bar/examples/with_home_link.example';

describe('AppBar', () => {
	it('should expose a banner that shows the home link', () => {
		render(<WithHomeLinkExample />);

		expect(screen.getByRole('banner')).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Home' })).toBeVisible();
	});
});
