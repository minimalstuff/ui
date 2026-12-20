import { render, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { UnstyledExample } from '#components/highlight/examples/unstyled.example';

describe('Highlight', () => {
	it('should draw an unstyled mark with the class of the consumer only', () => {
		const { container } = render(<UnstyledExample />);

		const mark = within(container).getByText('quick');

		expect(mark).toHaveClass('bg-pink-200');
		expect(mark).not.toHaveClass('ms-bg-highlight');
	});
});
