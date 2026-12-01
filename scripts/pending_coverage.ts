type PendingGroup = {
	/** Matches the description of a rule (`selector` or `selector (media)`) or the name of a token. */
	readonly pattern: RegExp;
	readonly reason: string;
};

/**
 * What the state stories do not reach yet. The run reports these as pending
 * instead of failing, so the rest of the check can block: each group goes
 * when a story applies its rules. One entry per group, one reason each.
 */
const PENDING_GROUPS: readonly PendingGroup[] = [
	{
		pattern: /ms-icon-theme-(?:light|dark)|ms-theme-toggle-(?:light|dark)/,
		reason:
			'ThemeToggle shows the icon of the one theme the global store holds: a story per theme is missing',
	},
	{
		pattern: /ms-modal-sheet-/,
		reason:
			'the radius, size, closing and fixed-height variants of the Modal sheet need a story per variant, and a dialog costs about 5 s per condition',
	},
	{
		pattern:
			/ms-toaster-item-(?:top|bottom)-.*\[data-state=closed\]|ms-toaster-bottom/,
		reason:
			'the toast store holds 5 toasts and one Toaster renders at a time: the six positions, their exit and the shift above a bottom sheet need a story each',
	},
	{
		pattern: /ms-rounded-(?:edge|l-|r-|t-)/,
		reason:
			'the radius steps of the Drawer, the SidePanel and the BottomSheet beyond none and xl are not in their state stories',
	},
];

export function findPendingReason(subject: string): string | undefined {
	return PENDING_GROUPS.find(({ pattern }) => pattern.test(subject))?.reason;
}
