import { createHash } from 'node:crypto';
import type { BrowserCommandContext } from 'vitest/node';

import { listLibraryRules } from '#node-scripts/list_library_rules.ts';
import { getStoryCdpSession } from '#node-scripts/story_cdp_session.ts';
import type { RuleUsageReport } from '#node-scripts/style_check_types.ts';

type SheetRules = {
	readonly hash: string;
	readonly indexByStartOffset: ReadonlyMap<number, number>;
};

const trackedSessions = new WeakSet<object>();
const rulesBySheet = new WeakMap<object, Map<string, SheetRules>>();

async function readSheetRules(
	context: BrowserCommandContext,
	styleSheetId: string
): Promise<SheetRules> {
	const { session } = await getStoryCdpSession(context);
	const cache = rulesBySheet.get(session) ?? new Map<string, SheetRules>();
	rulesBySheet.set(session, cache);
	const cached = cache.get(styleSheetId);
	if (cached) return cached;
	const { text } = await session.send('CSS.getStyleSheetText', {
		styleSheetId,
	});
	const sheetRules: SheetRules = {
		hash: createHash('sha1').update(text).digest('hex'),
		indexByStartOffset: new Map(
			listLibraryRules(text).map(({ startOffset, index }) => [
				startOffset,
				index,
			])
		),
	};
	cache.set(styleSheetId, sheetRules);
	return sheetRules;
}

/** Starts the browser's rule usage tracking, once per page: call it before the story renders. */
export async function startStoryRuleUsageTracking(
	context: BrowserCommandContext
): Promise<void> {
	const { session } = await getStoryCdpSession(context);
	if (trackedSessions.has(session)) return;
	trackedSessions.add(session);
	await session.send('CSS.startRuleUsageTracking');
}

/** Forgets what the page matched so far: the browser reports a rule once, so tracking starts over. */
export async function restartStoryRuleUsageTracking(
	context: BrowserCommandContext
): Promise<void> {
	const { session } = await getStoryCdpSession(context);
	await session.send('CSS.stopRuleUsageTracking');
	await session.send('CSS.startRuleUsageTracking');
}

/**
 * The rules of the library's stylesheet that matched an element since the
 * previous call, by position in the stylesheet.
 */
export async function takeStoryLibraryRuleUsage(
	context: BrowserCommandContext
): Promise<RuleUsageReport[]> {
	const { session, listLibraryStyleSheetIds } =
		await getStoryCdpSession(context);
	const libraryStyleSheetIds = await listLibraryStyleSheetIds();
	const { coverage } = await session.send('CSS.takeCoverageDelta');
	const usedCoverage = coverage.filter(
		(usage) => usage.used && libraryStyleSheetIds.has(usage.styleSheetId)
	);
	const sheetIds = Array.from(
		new Set(usedCoverage.map(({ styleSheetId }) => styleSheetId))
	);
	const sheets = new Map(
		await Promise.all(
			sheetIds.map(
				async (styleSheetId) =>
					[styleSheetId, await readSheetRules(context, styleSheetId)] as const
			)
		)
	);
	const usedBySheet = new Map<string, number[]>();
	for (const usage of usedCoverage) {
		const index = sheets
			.get(usage.styleSheetId)
			?.indexByStartOffset.get(usage.startOffset);
		if (index === undefined) continue;
		usedBySheet.set(usage.styleSheetId, [
			...(usedBySheet.get(usage.styleSheetId) ?? []),
			index,
		]);
	}
	return Promise.all(
		Array.from(usedBySheet, async ([styleSheetId, usedRuleIndexes]) => ({
			sheetHash: sheets.get(styleSheetId)?.hash ?? '',
			usedRuleIndexes: usedRuleIndexes.toSorted(
				(first, second) => first - second
			),
		}))
	);
}
