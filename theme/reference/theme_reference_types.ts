/**
 * `base` colours are what a theme provides, `derived` ones are computed from
 * them by `derive.css`, `plain` tokens have one value whatever the mode.
 */
export type ReferenceNature = 'base' | 'derived' | 'plain';

export type ReferenceToken = {
	readonly name: string;
	readonly nature: ReferenceNature;
	/** The `data-ms-theme` group of a derived colour, or the group a base colour names. */
	readonly group?: string;
	readonly isColor: boolean;
	readonly isIcon: boolean;
	/** The default in light mode, or the only default of a token without modes. */
	readonly light: string;
	/** The default in dark mode: only for a token that depends on the mode. */
	readonly dark?: string;
	readonly description: string;
	readonly slots: readonly string[];
};

export type ReferenceSection = {
	readonly id: string;
	readonly label: string;
	readonly tokens: readonly ReferenceToken[];
};

export type ReferenceHook = {
	readonly name: string;
	readonly fallback: string;
	readonly description: string;
};

export type ReferenceHookGroup = {
	readonly component: string;
	readonly hooks: readonly ReferenceHook[];
};

export type ThemeReference = {
	readonly sections: readonly ReferenceSection[];
	readonly hookGroups: readonly ReferenceHookGroup[];
};
