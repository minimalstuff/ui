type SearchEntryKind = 'Page' | 'Component' | 'Prop' | 'Token' | 'Changelog';

export type SearchEntry = {
	readonly kind: SearchEntryKind;
	readonly title: string;
	/** What the result belongs to: the component of a prop, the version of a changelog entry. */
	readonly detail: string;
	/** The path to follow, hash included, under the base of the site. */
	readonly path: string;
};
