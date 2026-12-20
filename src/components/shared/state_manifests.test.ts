import { expect, test } from 'vitest';

import * as components from '#components/index';
import { COMPONENT_DOCS } from '#site/registry/component_docs_registry.ts';
import { findComponentsWithoutManifest } from '#storybook/states/find_components_without_manifest.ts';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

/** Exports that are not a visual component of their own, with the reason they have no state manifest. */
const EXPORTS_WITHOUT_STATES: Readonly<Record<string, string>> = {
	ClientOnly: 'renders its children only on the client, no element',
	ModalFooter: 'portals its children into the footer of the dialog, no element',
	ModalProvider: 'mounts the modal root, no element',
	SidebarProvider: 'holds the state the sidebar parts share, no element',
	ToastProvider:
		'deprecated wrapper: it renders a Toaster, which has its own manifest',
	UIProvider: 'it is the provider that holds the defaults',
};

const MANIFEST_SUFFIX = '.states.ts';
const STORY_SUFFIX = '.states.stories.tsx';

const manifestModules = import.meta.glob<
	Record<string, StateManifest<unknown>>
>('/src/components/**/*.states.ts', { eager: true });
const storySources = import.meta.glob<string>(
	'/src/components/**/*.states.stories.tsx',
	{ eager: true, query: '?raw', import: 'default' }
);

function listManifests(): [path: string, manifest: StateManifest<unknown>][] {
	return Object.entries(manifestModules).map(([path, exports]) => {
		const manifests = Object.values(exports);
		if (manifests.length !== 1) {
			throw new Error(`${path} must export exactly one manifest`);
		}
		return [path, manifests[0]];
	});
}

test('should have one state manifest for every exported visual component', () => {
	const result = findComponentsWithoutManifest(
		Object.keys(components),
		new Set(Object.keys(EXPORTS_WITHOUT_STATES)),
		listManifests().map(([, manifest]) => manifest.component)
	);

	expect(result).toEqual({ missing: [], orphans: [] });
});

test('should list only exports that exist among the exclusions', () => {
	for (const name of Object.keys(EXPORTS_WITHOUT_STATES)) {
		expect(Object.keys(components)).toContain(name);
	}
});

test('should give every manifest states with unique names', () => {
	const faulty = listManifests()
		.filter(([, manifest]) => {
			const names = manifest.states.map(({ name }) => name);
			return names.length === 0 || new Set(names).size !== names.length;
		})
		.map(([path]) => path);

	expect(faulty).toEqual([]);
});

test('should render each manifest in a state story that imports it, or in the docs page of the component', () => {
	const documentedManifests = new Set(
		COMPONENT_DOCS.map(({ states }) => states)
	);
	const faulty = listManifests()
		.filter(([path, manifest]) => {
			if (documentedManifests.has(manifest)) return false;
			const source = storySources[path.replace(MANIFEST_SUFFIX, STORY_SUFFIX)];
			const manifestName = Object.keys(manifestModules[path])[0];
			return !(
				source?.includes(manifestName) &&
				source.includes('expectStatesRendered') &&
				source.includes(manifest.component)
			);
		})
		.map(([path]) => path);

	expect(faulty).toEqual([]);
});
