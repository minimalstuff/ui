import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { StateGrid } from '#site/component_page/state_grid.tsx';
import { COMPONENT_DOCS } from '#site/registry/component_docs_registry.ts';

describe('StateGrid', () => {
	it('should name each specimen after its state', () => {
		const docs = COMPONENT_DOCS.find(({ name }) => name === 'Button');
		if (!docs) throw new Error('Button is not documented');

		render(<StateGrid docs={docs} listRef={null} />);

		for (const { name } of docs.states.states) {
			const caption = screen.getByText(name, { selector: 'figcaption' });
			expect(caption.closest('figure')?.getAttribute('aria-labelledby')).toBe(
				caption.id
			);
		}
	});
});
