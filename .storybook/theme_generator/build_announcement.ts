/** An action that replaces the whole theme at once. */
export type ThemeAction =
	| { readonly type: 'preset'; readonly presetName: string }
	| { readonly type: 'undo' | 'redo' | 'reset' | 'import' };

const ACTION_MESSAGES = {
	undo: 'Undone.',
	redo: 'Redone.',
	reset: 'Theme reset to stock.',
	import: 'Imported theme applied.',
} as const;

/** What a screen reader hears once the action is done. */
export function buildAnnouncement(action: Readonly<ThemeAction>): string {
	if (action.type === 'preset') {
		return `Preset ${action.presetName} applied.`;
	}
	return ACTION_MESSAGES[action.type];
}
