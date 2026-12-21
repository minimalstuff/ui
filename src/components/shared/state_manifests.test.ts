import { expect, test } from 'vitest';

import * as components from '#components/index';
import { COMPONENT_DOCS } from '#site/registry/component_docs_registry.ts';
import { findComponentsWithoutManifest } from '#testing/states/find_components_without_manifest.ts';
import type { StateManifest } from '#testing/states/state_manifest.ts';

/** Exports that are not a visual component of their own, with the reason they have no state manifest and no page on the docs site (the README documents them). */
const NON_VISUAL_EXPORTS: Readonly<Record<string, string>> = {
	ClientOnly: 'renders its children only on the client, no element',
	ModalFooter: 'portals its children into the footer of the dialog, no element',
	ModalProvider: 'mounts the modal root, no element',
	SidebarProvider: 'holds the state the sidebar parts share, no element',
	ToastProvider:
		'deprecated wrapper: it renders a Toaster, which has its own manifest',
	UIProvider: 'it is the provider that holds the defaults',
};

const manifestModules = import.meta.glob<
	Record<string, StateManifest<unknown>>
>('/src/components/**/*.states.ts', { eager: true });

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
		new Set(Object.keys(NON_VISUAL_EXPORTS)),
		listManifests().map(([, manifest]) => manifest.component)
	);

	expect(result).toEqual({ missing: [], orphans: [] });
});

test('should list only exports that exist among the exclusions', () => {
	for (const name of Object.keys(NON_VISUAL_EXPORTS)) {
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

test('should render each manifest in the docs page of its component', () => {
	const documentedManifests = new Set(
		COMPONENT_DOCS.map(({ states }) => states)
	);
	const faulty = listManifests()
		.filter(([, manifest]) => !documentedManifests.has(manifest))
		.map(([path]) => path);

	expect(faulty).toEqual([]);
});

test('should have a docs page for every exported visual component', () => {
	const { missing } = findComponentsWithoutManifest(
		Object.keys(components),
		new Set(Object.keys(NON_VISUAL_EXPORTS)),
		COMPONENT_DOCS.map(({ name }) => name)
	);

	expect(missing).toEqual([]);
});
