import clsx from 'clsx';

import { CONTROL_BG, SURFACE_BORDER } from '#components/shared/surface_tokens';
import type { OverviewEntry } from '#site/overview/overview_entry.ts';
import { toSlug } from '#site/registry/build_navigation.ts';
import { handleInternalLinkClick } from '#site/routing/navigate_to.ts';
import { buildComponentPath } from '#site/routing/parse_route.ts';

export function OverviewEntryCard({
	entry,
}: Readonly<{ entry: OverviewEntry }>) {
	const { name, Story, isWide } = entry;

	return (
		<li
			className={clsx(
				'flex min-w-0 flex-col overflow-hidden rounded-xl border',
				isWide && 'overview-card-wide',
				SURFACE_BORDER,
				CONTROL_BG
			)}
		>
			<div className="flex min-h-32 flex-1 items-center justify-center overflow-hidden p-4">
				<Story />
			</div>
			<div
				className={clsx(
					'flex items-center justify-between gap-2 border-t px-4 py-3',
					SURFACE_BORDER
				)}
			>
				<h3 className="m-0 text-sm font-medium text-[var(--ms-color-ink)]">
					{name}
				</h3>
				<a
					href={buildComponentPath(toSlug(name), import.meta.env.BASE_URL)}
					onClick={handleInternalLinkClick}
					aria-label={`Docs for ${name}`}
					className="text-sm text-[var(--ms-color-primary-ink)] underline-offset-2 hover:underline"
				>
					Docs
				</a>
			</div>
		</li>
	);
}
