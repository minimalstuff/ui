import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { UnstyledExample } from '#components/menu_item/examples/unstyled.example';

describe('MenuItem', () => {
	it('should keep only its own classes when it is unstyled', () => {
		render(<UnstyledExample />);

		const item = screen.getByRole('menuitem', { name: 'Move up' });

		expect(item).toHaveClass('bg-indigo-950');
		expect(item).not.toHaveClass('ms-px-3');
	});
});
