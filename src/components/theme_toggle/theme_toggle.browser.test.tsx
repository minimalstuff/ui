import { render, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { UnstyledExample } from '#components/theme_toggle/examples/unstyled.example';

describe('ThemeToggle', () => {
	it('should keep the accessible name of an unstyled toggle and leave out its border', () => {
		const { container } = render(<UnstyledExample />);

		const button = within(container).getByRole('button');

		expect(button).toHaveAccessibleName(/Switch to .* theme/);
		expect(button).not.toHaveClass('ms-border');
	});
});
