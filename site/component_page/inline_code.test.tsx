import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { InlineCode } from '#site/component_page/inline_code.tsx';

describe('InlineCode', () => {
	it('should draw backticked spans as code and starred ones in bold', () => {
		const { container } = render(
			<InlineCode text="**Breaking:** the `size` prop" />
		);

		expect(container.querySelector('strong')?.textContent).toBe('Breaking:');
		expect(container.querySelector('code')?.textContent).toBe('size');
		expect(container.textContent).toBe('Breaking: the size prop');
	});
});
