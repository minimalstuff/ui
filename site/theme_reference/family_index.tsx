import type { MouseEvent } from 'react';

type IndexEntry = {
	readonly id: string;
	readonly label: string;
	readonly count: number;
};

type FamilyIndexProps = {
	entries: readonly IndexEntry[];
};

export const HEADING_ID_PREFIX = 'theme-ref-';

/** Scrolls to the heading of a link and moves the focus there, since a hash link would change the address of the page without moving the focus. */
function jumpToHeading(event: MouseEvent<HTMLAnchorElement>): void {
	const heading = document.getElementById(event.currentTarget.hash.slice(1));
	if (!heading) return;
	event.preventDefault();
	heading.scrollIntoView();
	heading.focus();
}

/** Links to each family of the contract and to the hooks. */
export const FamilyIndex = ({ entries }: Readonly<FamilyIndexProps>) => (
	<nav aria-label="Token families">
		<ul className="theme-ref-index">
			{entries.map(({ id, label, count }) => (
				<li key={id}>
					<a href={`#${HEADING_ID_PREFIX}${id}`} onClick={jumpToHeading}>
						{label} ({count})
					</a>
				</li>
			))}
		</ul>
	</nav>
);
