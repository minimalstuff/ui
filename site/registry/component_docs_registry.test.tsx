import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';

import { COMPONENT_DOCS } from '#site/registry/component_docs_registry.ts';

const EXAMPLES = COMPONENT_DOCS.flatMap((docs) =>
	docs.examples.map((example) => ({ ...example, componentName: docs.name }))
);

describe('component docs registry', () => {
	it.each(EXAMPLES)(
		'should render the $name example of $componentName with no violation axe can find',
		async ({ component: Example, source }) => {
			const { container } = render(<Example />);

			expect(source).toContain('export function');
			expect(await axe(container)).toHaveNoViolations();
		}
	);
});
