import type {
	Difference,
	SnapshotSummary,
} from '#node-scripts/style_snapshot_comparison.ts';

const MAXIMUM_LISTED_DIFFERENCES = 100;
const MAXIMUM_SUMMARY_ROWS = 30;
const ABSENT_VALUE = '(initial)';

const PRESENCE_DESCRIPTIONS = {
	'story-only-in-base': 'story only in base',
	'story-only-in-head': 'story only in head',
	'element-only-in-base': 'element only in base',
	'element-only-in-head': 'element only in head',
} as const;

function describeDifference(difference: Difference): string {
	const location = `${difference.instance} ${difference.storyFile} > ${difference.story}`;
	if (difference.kind !== 'property') {
		const elementPath = difference.elementPath
			? `: ${difference.elementPath}`
			: '';
		return `${location}: ${PRESENCE_DESCRIPTIONS[difference.kind]}${elementPath}`;
	}
	const state = difference.state === 'rest' ? '' : ` [${difference.state}]`;
	const before = difference.before ?? ABSENT_VALUE;
	const after = difference.after ?? ABSENT_VALUE;
	return `${location}: ${difference.elementPath}${state} ${difference.target} ${difference.property}: ${before} -> ${after}`;
}

function formatCounts(
	title: string,
	counts: Readonly<Record<string, number>>
): string[] {
	const rows = Object.entries(counts).sort(
		([, left], [, right]) => right - left
	);
	const listedRows = rows
		.slice(0, MAXIMUM_SUMMARY_ROWS)
		.map(([name, count]) => `  ${count}\t${name}`);
	const hiddenCount = rows.length - listedRows.length;
	const footer = hiddenCount > 0 ? [`  ... ${hiddenCount} more`] : [];
	return [title, ...listedRows, ...footer];
}

/** Human-readable report: the first differences, then the summary by story file and by property. */
export function formatDifferencesReport(
	differences: readonly Difference[],
	summary: SnapshotSummary
): string {
	const listed = differences
		.slice(0, MAXIMUM_LISTED_DIFFERENCES)
		.map(describeDifference);
	const hiddenCount = differences.length - listed.length;
	const footer =
		hiddenCount > 0 ? [`... ${hiddenCount} more (use --json for all)`] : [];
	return [
		...listed,
		...footer,
		'',
		`${summary.total} difference(s)`,
		...formatCounts('By story file:', summary.byStoryFile),
		...formatCounts('By property:', summary.byProperty),
	].join('\n');
}
