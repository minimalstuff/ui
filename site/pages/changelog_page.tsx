import { useMemo, useState } from 'react';
import { releases } from 'virtual:ms-changelog';

import { Badge } from '#components/badge/badge';
import { SegmentedControl } from '#components/segmented_control/segmented_control';
import { findComponentPath } from '#site/changelog/find_component_path.ts';
import { getChangelogKindColor } from '#site/component_page/changelog_kind_color.ts';
import { InlineCode } from '#site/component_page/inline_code.tsx';
import { PageHeading } from '#site/pages/page_heading.tsx';
import { NAVIGATION_ENTRIES } from '#site/registry/site_navigation.ts';
import { handleInternalLinkClick } from '#site/routing/navigate_to.ts';

const ALL_KINDS = 'All';
const COMPONENT_NAMES: ReadonlySet<string> = new Set(
	NAVIGATION_ENTRIES.map(({ name }) => name)
);

function listKinds(): string[] {
	const kinds = releases.flatMap(({ items }) => items.map(({ kind }) => kind));
	return [ALL_KINDS, ...new Set(kinds)];
}

const KIND_OPTIONS = listKinds().map((kind) => ({ value: kind, label: kind }));

function findPath(code: string): string | undefined {
	return findComponentPath(code, COMPONENT_NAMES, import.meta.env.BASE_URL);
}

function describeVisibleChanges(
	visibleReleases: readonly { readonly items: readonly unknown[] }[]
): string {
	const changeCount = visibleReleases.reduce(
		(total, { items }) => total + items.length,
		0
	);
	const releaseCount = visibleReleases.length;
	return `${changeCount} ${changeCount === 1 ? 'change' : 'changes'} in ${releaseCount} ${releaseCount === 1 ? 'release' : 'releases'}.`;
}

export function ChangelogPage() {
	const [kind, setKind] = useState(ALL_KINDS);
	const visibleReleases = useMemo(
		() =>
			releases
				.map((release) => ({
					...release,
					items: release.items.filter(
						(item) => kind === ALL_KINDS || item.kind === kind
					),
				}))
				.filter(({ items }) => items.length > 0),
		[kind]
	);

	return (
		<div className="flex flex-col gap-8">
			<PageHeading title="Changelog">
				<p className="m-0">
					Written for the people who use the library. Filter by kind of change,
					jump from any entry to the component it touches.
				</p>
			</PageHeading>
			<SegmentedControl
				legend="Kind of change"
				options={KIND_OPTIONS}
				value={kind}
				onChange={setKind}
			/>
			<output className="block text-sm text-[var(--ms-color-ink-muted)]">
				{describeVisibleChanges(visibleReleases)}
			</output>
			<div className="flex flex-col gap-10">
				{visibleReleases.map((release) => (
					<section
						key={release.version}
						aria-labelledby={`release-${release.version}`}
						className="grid gap-4 md:grid-cols-[10rem_minmax(0,1fr)]"
					>
						<header className="flex flex-col gap-1">
							<h2
								id={`release-${release.version}`}
								className="m-0 text-lg font-semibold"
							>
								{release.version}
							</h2>
							{release.date && (
								<time
									dateTime={release.date}
									className="text-sm text-[var(--ms-color-ink-muted)]"
								>
									{release.date}
								</time>
							)}
							{release.compareUrl && (
								<a href={release.compareUrl} className="text-sm underline">
									Compare
									<span className="sr-only"> {release.version} on GitHub</span>
								</a>
							)}
						</header>
						<ul className="m-0 flex list-none flex-col gap-3 p-0 text-sm">
							{release.items.map((item, position) => (
								<li
									key={`${item.kind}-${position}`}
									className="grid items-start gap-2 sm:grid-cols-[6rem_minmax(0,1fr)]"
								>
									<span>
										<Badge color={getChangelogKindColor(item.kind)} size="sm">
											{item.kind}
										</Badge>
									</span>
									<span>
										<InlineCode
											text={item.text}
											findCodePath={findPath}
											onCodeLinkClick={handleInternalLinkClick}
										/>
									</span>
								</li>
							))}
						</ul>
					</section>
				))}
			</div>
		</div>
	);
}
