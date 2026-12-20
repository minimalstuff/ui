import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { COMPONENT_DOCS } from '#site/registry/component_docs_registry.ts';
import { StatesGallery } from '#storybook/states/states_gallery';
import {
	readEmptyStateNames,
	readRenderedStateNames,
} from '#testing/read_rendered_states.ts';

describe('state manifests', () => {
	it.each(COMPONENT_DOCS)(
		'should render every state of the $name manifest',
		({ states, render: renderComponent }) => {
			const { container } = render(
				<StatesGallery manifest={states} render={renderComponent} />
			);

			expect(readRenderedStateNames(container)).toEqual(
				states.states.map(({ name }) => name)
			);
			expect(readEmptyStateNames(container)).toEqual([]);
		}
	);
});
