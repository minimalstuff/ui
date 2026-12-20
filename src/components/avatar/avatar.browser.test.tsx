import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { NextToNameExample } from '#components/avatar/examples/next_to_name.example';

describe('Avatar', () => {
	it('should hide a decorative avatar from screen readers and leave it unnamed', () => {
		const { container } = render(<NextToNameExample />);

		const avatar = container.querySelector('[data-ms-slot="avatar"]');

		expect(avatar).toHaveAttribute('aria-hidden', 'true');
		expect(avatar).not.toHaveAttribute('aria-label');
	});
});
