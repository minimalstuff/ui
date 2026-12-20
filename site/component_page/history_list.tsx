import { Badge } from '#components/badge/badge';
import { getChangelogKindColor } from '#site/component_page/changelog_kind_color.ts';
import { InlineCode } from '#site/component_page/inline_code.tsx';
import type { ChangelogEntry } from '#site/plugins/docs_data_types.ts';

const CHANGELOG_URL =
	'https://github.com/minimalstuff/ui/blob/main/CHANGELOG.md';

export const HistoryList = ({
	history,
}: {
	readonly history: readonly ChangelogEntry[];
}) => (
	<div className="flex flex-col gap-3">
		<p className="m-0 text-sm text-[var(--ms-color-ink-muted)]">
			The entries of the changelog that name this component, newest first.
		</p>
		<ul className="m-0 flex list-none flex-col gap-3 p-0 text-sm">
			{history.map((entry) => (
				<li
					key={`${entry.version}-${entry.text}`}
					className="grid items-start gap-2 sm:grid-cols-[6rem_minmax(0,1fr)_7rem]"
				>
					<span>
						<Badge color={getChangelogKindColor(entry.kind)} size="sm">
							{entry.kind}
						</Badge>
					</span>
					<span>
						<InlineCode text={entry.text} />
					</span>
					<span className="text-[var(--ms-color-ink-muted)]">
						{entry.version}
					</span>
				</li>
			))}
		</ul>
		<a className="text-sm underline" href={CHANGELOG_URL}>
			Full changelog
		</a>
	</div>
);
