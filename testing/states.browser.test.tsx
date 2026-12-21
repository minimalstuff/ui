import { render, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { COMPONENT_DOCS } from '#site/registry/component_docs_registry.ts';
import { StatesGallery } from '#storybook/states/states_gallery';
import {
	readEmptyStateNames,
	readRenderedStateNames,
} from '#testing/read_rendered_states.ts';

const OPEN_STATE_NAME_PREFIX = 'open';

function listOpenStates(container: Element): HTMLElement[] {
	return Array.from(
		container.querySelectorAll<HTMLElement>('[data-ms-state]')
	).filter((state) =>
		state.getAttribute('data-ms-state')?.startsWith(OPEN_STATE_NAME_PREFIX)
	);
}

async function openStatePopups(container: Element): Promise<void> {
	for (const state of listOpenStates(container)) {
		await userEvent.click(within(state).getByRole('combobox'));
		await userEvent.keyboard('{ArrowDown}');
	}
}

describe('state manifests', () => {
	it.each(COMPONENT_DOCS)(
		'should render every state of the $name manifest',
		async ({ states, render: renderComponent }) => {
			const { container } = render(
				<StatesGallery manifest={states} render={renderComponent} />
			);

			expect(readRenderedStateNames(container)).toEqual(
				states.states.map(({ name }) => name)
			);
			expect(readEmptyStateNames(container)).toEqual([]);
			await openStatePopups(container);
		}
	);
});
