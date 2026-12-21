import { useEffect } from 'react';

import { ModalProvider } from '#components/modal_provider/modal_provider';
import { ComponentPage } from '#site/component_page/component_page.tsx';
import { MessagePage } from '#site/pages/message_page.tsx';
import {
	buildNavigation,
	type NavigationEntry,
} from '#site/registry/build_navigation.ts';
import { COMPONENT_DOCS } from '#site/registry/component_docs_registry.ts';
import { PENDING_COMPONENTS } from '#site/registry/pending_components.ts';
import { type Route } from '#site/routing/parse_route.ts';
import { useFocusContentOnNavigation } from '#site/routing/use_focus_content_on_navigation.ts';
import { useRoute } from '#site/routing/use_route.ts';
import { SiteShell } from '#site/shell/site_shell.tsx';

const SITE_NAME = 'minimalstuff/ui';
const NAVIGATION = buildNavigation(COMPONENT_DOCS, PENDING_COMPONENTS);
const ENTRIES = NAVIGATION.flatMap((section) => section.entries);

/** The home shows the first documented component until it has a page of its own. */
function findEntry(route: Route): NavigationEntry | undefined {
	if (route.kind === 'home') return ENTRIES.find((entry) => entry.docs);
	if (route.kind === 'unknown') return undefined;
	return ENTRIES.find((entry) => entry.slug === route.slug);
}

const PageContent = ({ entry }: { entry: NavigationEntry | undefined }) => {
	if (!entry) {
		return (
			<MessagePage
				title="Page not found"
				message="Pick a component in the navigation."
			/>
		);
	}
	if (!entry.docs) {
		return (
			<MessagePage title={entry.name} message="Not documented here yet." />
		);
	}
	return <ComponentPage key={entry.slug} docs={entry.docs} />;
};

export function SiteApp() {
	const entry = findEntry(useRoute());
	useFocusContentOnNavigation(entry?.slug ?? '');

	useEffect(() => {
		document.title = entry ? `${entry.name} - ${SITE_NAME}` : SITE_NAME;
	}, [entry]);

	return (
		<>
			<ModalProvider />
			<SiteShell sections={NAVIGATION} currentSlug={entry?.slug}>
				<PageContent entry={entry} />
			</SiteShell>
		</>
	);
}
