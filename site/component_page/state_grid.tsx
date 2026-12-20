import { type Ref, useId } from 'react';

import type { RegisteredDocs } from '#site/docs_format.ts';

type StateGridProps = {
	docs: RegisteredDocs;
	/** The list that holds the specimens, which the accessibility panel measures. */
	listRef: Ref<HTMLUListElement>;
};

export function StateGrid({ docs, listRef }: Readonly<StateGridProps>) {
	const idPrefix = useId();

	return (
		<ul
			ref={listRef}
			// Safari with VoiceOver drops list semantics from a list styled with `list-style: none` unless the role is explicit.
			// oxlint-disable-next-line jsx-a11y/no-redundant-roles
			role="list"
			className="site-measured m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-3 p-0"
		>
			{docs.states.states.map((state, position) => (
				<li
					key={state.name}
					data-ms-state={state.name}
					className="rounded-md border border-[var(--ms-color-border)] bg-[var(--ms-color-surface)]"
				>
					<figure
						aria-labelledby={`${idPrefix}-${position}`}
						className="m-0 flex h-full flex-col items-center justify-between gap-3 p-4"
					>
						{docs.render(state.props)}
						<figcaption
							id={`${idPrefix}-${position}`}
							className="text-xs text-[var(--ms-color-ink-muted)]"
						>
							{state.name}
						</figcaption>
					</figure>
				</li>
			))}
		</ul>
	);
}
