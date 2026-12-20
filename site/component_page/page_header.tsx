import { Badge } from '#components/badge/badge';
import { InlineCode } from '#site/component_page/inline_code.tsx';
import type { RegisteredDocs } from '#site/docs_format.ts';
import type { ChangelogEntry } from '#site/plugins/docs_data_types.ts';

export const PageHeader = ({
	docs,
	lastChange,
}: {
	readonly docs: RegisteredDocs;
	readonly lastChange: ChangelogEntry | undefined;
}) => (
	<header className="flex flex-col items-start gap-2">
		<p className="m-0 text-sm text-[var(--ms-color-ink-muted)]">
			Components / {docs.section}
		</p>
		<h1 className="m-0 text-3xl font-semibold">{docs.name}</h1>
		<p className="m-0 max-w-2xl text-[var(--ms-color-ink-muted)]">
			<InlineCode text={docs.summary} />
		</p>
		<div className="flex flex-wrap gap-2">
			<Badge color="neutral">{docs.states.states.length} states</Badge>
			{lastChange && (
				<Badge color="neutral">Last changed in {lastChange.version}</Badge>
			)}
		</div>
	</header>
);
