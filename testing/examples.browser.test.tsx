import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { COMPONENT_DOCS } from '#site/registry/component_docs_registry.ts';

const EXAMPLES = COMPONENT_DOCS.flatMap((docs) =>
	docs.examples.map((example) => ({ ...example, componentName: docs.name }))
);

describe('docs examples', () => {
	it.each(EXAMPLES)(
		'should render the $name example of $componentName',
		({ component: Example }) => {
			const { container } = render(<Example />);

			expect(container).not.toBeEmptyDOMElement();
		}
	);
});
