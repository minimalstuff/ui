import { Sidebar } from '#components/sidebar/sidebar';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarSection } from '#components/sidebar/sidebar_section';
import type { DocsSection } from '#site/docs_format.ts';
import type { NavigationSection } from '#site/registry/build_navigation.ts';
import { handleInternalLinkClick } from '#site/routing/navigate_to.ts';
import {
	buildComponentPath,
	buildPagePath,
} from '#site/routing/parse_route.ts';
import {
	SITE_PAGE_GROUPS,
	SITE_PAGES,
	type SitePageId,
} from '#site/routing/site_pages.ts';
import { useCloseDrawerOnHistory } from '#site/shell/use_close_drawer_on_history.ts';

const SECTION_ICONS: Readonly<Record<DocsSection, string>> = {
	Actions: 'i-mdi-cursor-default-click-outline',
	Forms: 'i-mdi-form-textbox',
	Display: 'i-mdi-card-text-outline',
	Overlays: 'i-mdi-layers-outline',
};

type SideNavProps = {
	sections: readonly NavigationSection[];
	currentPageId: SitePageId | undefined;
	currentSlug: string | undefined;
};

export function SideNav({
	sections,
	currentPageId,
	currentSlug,
}: Readonly<SideNavProps>) {
	useCloseDrawerOnHistory();

	return (
		<Sidebar label="Documentation" collapsed="rail">
			{SITE_PAGE_GROUPS.map((group) => (
				<SidebarSection key={group} title={group}>
					{SITE_PAGES.filter((page) => page.group === group).map((page) => (
						<SidebarLink
							key={page.id}
							icon={page.icon}
							href={buildPagePath(page.path, import.meta.env.BASE_URL)}
							aria-current={page.id === currentPageId ? 'page' : undefined}
							onClick={handleInternalLinkClick}
						>
							{page.title}
						</SidebarLink>
					))}
				</SidebarSection>
			))}
			{sections.map((section) => (
				<SidebarSection key={section.title} title={section.title}>
					{section.entries.map((entry) => (
						<SidebarLink
							key={entry.slug}
							icon={SECTION_ICONS[section.title]}
							href={buildComponentPath(entry.slug, import.meta.env.BASE_URL)}
							aria-current={entry.slug === currentSlug ? 'page' : undefined}
							onClick={handleInternalLinkClick}
						>
							{entry.name}
						</SidebarLink>
					))}
				</SidebarSection>
			))}
		</Sidebar>
	);
}
