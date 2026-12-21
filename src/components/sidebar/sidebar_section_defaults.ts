/** The props of `SidebarSection` that `UIProvider` can set for every sidebar section below it. */
export type SidebarSectionDefaults = {
	/** Strips the spacing, the typography of the title and the separator line. */
	unstyled?: boolean;
	/** Class on the group of entries. */
	className?: string;
	/** Class on the title of the group, hidden once the sidebar is folded. */
	titleClassName?: string;
};
