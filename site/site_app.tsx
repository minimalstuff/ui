import { type ComponentType, lazy, Suspense, useEffect } from 'react';

import { ModalProvider } from '#components/modal_provider/modal_provider';
import { ComponentPage } from '#site/component_page/component_page.tsx';
import { MessagePage } from '#site/pages/message_page.tsx';
import { OverviewPage } from '#site/pages/overview_page.tsx';
import { PrinciplesPage } from '#site/pages/principles_page.tsx';
import {
	NAVIGATION,
	NAVIGATION_ENTRIES,
} from '#site/registry/site_navigation.ts';
import { type Route } from '#site/routing/parse_route.ts';
import { findSitePage, type SitePageId } from '#site/routing/site_pages.ts';
import { useFocusContentOnNavigation } from '#site/routing/use_focus_content_on_navigation.ts';
import { useRoute } from '#site/routing/use_route.ts';
import { SiteShell } from '#site/shell/site_shell.tsx';

const SITE_NAME = 'minimalstuff/ui';

const ChangelogPage = lazy(() =>
	import('#site/pages/changelog_page.tsx').then((module) => ({
		default: module.ChangelogPage,
	}))
);
const TokensPage = lazy(() =>
	import('#site/pages/tokens_page.tsx').then((module) => ({
		default: module.TokensPage,
	}))
);
const ThemeGeneratorPage = lazy(() =>
	import('#site/pages/theme_generator_page.tsx').then((module) => ({
		default: module.ThemeGeneratorPage,
	}))
);

const PAGES: Readonly<Record<SitePageId, ComponentType>> = {
	overview: OverviewPage,
	changelog: ChangelogPage,
	tokens: TokensPage,
	'theme-generator': ThemeGeneratorPage,
	principles: PrinciplesPage,
};

const WIDE_PAGES: ReadonlySet<SitePageId> = new Set(['theme-generator']);

function findEntry(route: Route) {
	if (route.kind !== 'component') return undefined;
	return NAVIGATION_ENTRIES.find((entry) => entry.slug === route.slug);
}

function describeRoute(route: Route): { key: string; title: string } {
	if (route.kind === 'page') {
		const { title } = findSitePage(route.id);
		return { key: route.id, title };
	}
	const entry = findEntry(route);
	if (!entry) return { key: 'unknown', title: 'Page not found' };
	return { key: `components/${entry.slug}`, title: entry.name };
}

const PageContent = ({ route }: { route: Route }) => {
	if (route.kind === 'page') {
		const Page = PAGES[route.id];
		return (
			<Suspense fallback={<MessagePage title="Loading" message="" />}>
				<Page />
			</Suspense>
		);
	}
	const entry = findEntry(route);
	if (!entry) {
		return (
			<MessagePage
				title="Page not found"
				message="Pick a page or a component in the navigation."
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
	const route = useRoute();
	const { key, title } = describeRoute(route);
	useFocusContentOnNavigation(key);

	useEffect(() => {
		document.title =
			route.kind === 'unknown' ? SITE_NAME : `${title} - ${SITE_NAME}`;
	}, [route.kind, title]);

	return (
		<>
			<ModalProvider />
			<SiteShell
				sections={NAVIGATION}
				currentPageId={route.kind === 'page' ? route.id : undefined}
				currentSlug={route.kind === 'component' ? route.slug : undefined}
				isWide={route.kind === 'page' && WIDE_PAGES.has(route.id)}
			>
				<PageContent route={route} />
			</SiteShell>
		</>
	);
}
