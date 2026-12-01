import { expect } from 'storybook/test';

import type { StateManifest } from '#storybook/states/state_manifest.ts';

const STATE_ATTRIBUTE = 'data-ms-state';
const LABEL_AND_CONTENT_COUNT = 2;

/** Asserts that the story rendered each state of the manifest once, with something next to its label. */
export async function expectStatesRendered(
	canvasElement: Element,
	manifest: StateManifest<unknown>
): Promise<void> {
	const wrappers = Array.from(
		canvasElement.ownerDocument.querySelectorAll(`[${STATE_ATTRIBUTE}]`)
	);
	await expect(
		wrappers.map((wrapper) => wrapper.getAttribute(STATE_ATTRIBUTE))
	).toEqual(manifest.states.map(({ name }) => name));
	const emptyStates = wrappers
		.filter((wrapper) => wrapper.children.length < LABEL_AND_CONTENT_COUNT)
		.map((wrapper) => wrapper.getAttribute(STATE_ATTRIBUTE));
	await expect(emptyStates).toEqual([]);
}
