import {
	buildNavigation,
	type NavigationEntry,
} from '#site/registry/build_navigation.ts';
import { COMPONENT_DOCS } from '#site/registry/component_docs_registry.ts';
import { PENDING_COMPONENTS } from '#site/registry/pending_components.ts';

export const NAVIGATION = buildNavigation(COMPONENT_DOCS, PENDING_COMPONENTS);

export const NAVIGATION_ENTRIES: readonly NavigationEntry[] =
	NAVIGATION.flatMap((section) => section.entries);
