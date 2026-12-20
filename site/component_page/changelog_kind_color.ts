import type { BadgeColor } from '#components/badge/badge';

const KIND_COLORS: Readonly<Record<string, BadgeColor>> = {
	Added: 'success',
	Changed: 'primary',
	Fixed: 'warning',
	Deprecated: 'neutral',
	Removed: 'danger',
	Breaking: 'danger',
};

/** The colour of a changelog heading. The word stays on the badge: colour is never the only cue. */
export function getChangelogKindColor(kind: string): BadgeColor {
	return KIND_COLORS[kind] ?? 'neutral';
}
