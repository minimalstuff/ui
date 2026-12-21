import clsx from 'clsx';
import { type ReactNode, useState } from 'react';

import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import type { NavigationSection } from '#site/registry/build_navigation.ts';
import type { SitePageId } from '#site/routing/site_pages.ts';
import { CONTENT_ID } from '#site/shell/content_id.ts';
import { SideNav } from '#site/shell/side_nav.tsx';
import { SkipLink } from '#site/shell/skip_link.tsx';
import { TopBar } from '#site/shell/top_bar.tsx';

const WIDE_SCREEN_QUERY = '(min-width: 48rem)';

type SiteShellProps = {
	sections: readonly NavigationSection[];
	currentPageId: SitePageId | undefined;
	currentSlug: string | undefined;
	isWide: boolean;
	children: ReactNode;
};

export function SiteShell({
	sections,
	currentPageId,
	currentSlug,
	isWide,
	children,
}: Readonly<SiteShellProps>) {
	const [isNavigationOpen, setIsNavigationOpen] = useState(
		() => window.matchMedia(WIDE_SCREEN_QUERY).matches
	);

	return (
		<SidebarProvider
			isOpen={isNavigationOpen}
			onOpenChange={setIsNavigationOpen}
		>
			<SkipLink />
			<TopBar />
			<div className="flex items-start">
				<SideNav
					sections={sections}
					currentPageId={currentPageId}
					currentSlug={currentSlug}
				/>
				<main
					id={CONTENT_ID}
					tabIndex={-1}
					className="min-w-0 flex-1 p-4 md:p-8"
				>
					<div className={clsx('mx-auto', isWide ? 'max-w-none' : 'max-w-5xl')}>
						{children}
					</div>
				</main>
			</div>
		</SidebarProvider>
	);
}
