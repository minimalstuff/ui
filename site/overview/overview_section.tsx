import { OverviewEntryCard } from '#site/overview/overview_card.tsx';
import type { OverviewGroup } from '#site/overview/overview_entry.ts';

export function OverviewSection({ group }: Readonly<{ group: OverviewGroup }>) {
	return (
		<section className="flex flex-col gap-4">
			<h2 className="m-0 text-lg font-semibold text-[var(--ms-color-ink)]">
				{group.label}{' '}
				<span className="font-normal text-[var(--ms-color-ink-muted)]">
					({group.entries.length})
				</span>
			</h2>
			<ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4 p-0">
				{group.entries.map((entry) => (
					<OverviewEntryCard key={entry.name} entry={entry} />
				))}
			</ul>
		</section>
	);
}
