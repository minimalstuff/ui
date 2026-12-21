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

	it('should draw a markdown link as a link', () => {
		const { container } = render(
			<InlineCode text="see [the guide](https://example.com/guide)" />
		);

		expect(container.querySelector('a')?.getAttribute('href')).toBe(
			'https://example.com/guide'
		);
	});

	it('should link a backticked name that has a path', () => {
		const { container } = render(
			<InlineCode
				text="the `Button` and `size`"
				findCodePath={(code) =>
					code === 'Button' ? '/components/button' : undefined
				}
			/>
		);

		expect(container.querySelectorAll('a')).toHaveLength(1);
		expect(container.querySelector('a code')?.textContent).toBe('Button');
	});

	it('should point a relative markdown link at the repository', () => {
		const { container } = render(
			<InlineCode text="read [the guide](docs/guide.md)" />
		);

		expect(container.querySelector('a')?.getAttribute('href')).toBe(
			'https://github.com/minimalstuff/ui/blob/main/docs/guide.md'
		);
	});
});
