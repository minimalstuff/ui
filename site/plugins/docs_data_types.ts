export type ComponentProp = {
	readonly name: string;
	readonly type: string;
	/** The literal the component falls back to when the prop is absent. */
	readonly defaultValue?: string;
	/** The JSDoc of the prop, empty when it has none. */
	readonly description: string;
	readonly isRequired: boolean;
};

export type ChangelogEntry = {
	readonly version: string;
	/** `Added`, `Changed`, `Fixed`... the heading the entry sits under. */
	readonly kind: string;
	readonly text: string;
};

export type TestGroup = {
	readonly title: string;
	readonly tests: readonly string[];
};

/** What the docs of a component read from the sources at build time. */
export type ComponentDocsData = {
	readonly props: readonly ComponentProp[];
	readonly history: readonly ChangelogEntry[];
	readonly testGroups: readonly TestGroup[];
};
