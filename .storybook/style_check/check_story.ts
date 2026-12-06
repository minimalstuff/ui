import { commands } from 'vitest/browser';

import type { StyleCheckReport } from '#node-scripts/style_check_report.ts';
import { applyCondition } from '#storybook/style_check/apply_condition.ts';
import {
	REST_CONDITIONS,
	STATE_CONDITIONS,
	type CheckCondition,
} from '#storybook/style_check/check_conditions.ts';
import { clearCondition } from '#storybook/style_check/clear_condition.ts';
import { readDeclaredConditions } from '#storybook/style_check/declared_conditions.ts';
import { findVanishedHeldElements } from '#storybook/style_check/held_exit_selectors.ts';
import { measureCondition } from '#storybook/style_check/measure_condition.ts';
import { waitForStableDocument } from '#storybook/style_check/wait_for_stable_document.ts';
import { waitForQuietDocument } from '#storybook/style_snapshot/wait_for_quiet_document.ts';

export type StoryCheckResult = {
	/** Each failure with the labels of the conditions it showed up in. */
	readonly failures: readonly string[];
	readonly report: StyleCheckReport;
};

type LabelledOutcome = {
	readonly label: string;
	readonly outcome: Awaited<ReturnType<typeof measureCondition>>;
};

async function measureInCondition(
	condition: Readonly<CheckCondition>,
	isSlotCheckExempt: boolean,
	viewport: { readonly width: number; readonly height: number }
) {
	await applyCondition(condition, viewport);
	try {
		return await measureCondition({
			isSlotCheckExempt,
			isForcedColors: condition.media.forcedColors === 'active',
		});
	} finally {
		await clearCondition(viewport);
	}
}

/**
 * What matched while the story rendered and played includes the passing states
 * of an enter or an exit, which depend on timing: only what the settled page
 * matches counts, so that two runs report the same. The browser reports a rule
 * once, when it first matches, so the tracking starts over and the whole page
 * is matched again, which a new stylesheet forces.
 */
async function restartRuleUsageOnTheSettledPage(): Promise<void> {
	await commands.restartRuleUsageTracking();
	const style = document.createElement('style');
	document.head.append(style);
	getComputedStyle(document.body).getPropertyValue('color');
	style.remove();
	getComputedStyle(document.body).getPropertyValue('color');
}

/**
 * Looks at the story that just ran, in each condition of its kind, and
 * collects what the run-level checks need. The story must be done: its play
 * function has finished and its timers have fired.
 */
export async function checkStory(
	isStateStory: boolean,
	isSlotCheckExempt: boolean
): Promise<StoryCheckResult> {
	await waitForQuietDocument();
	await waitForStableDocument();
	await document.fonts.ready;
	await restartRuleUsageOnTheSettledPage();
	const viewport = { width: window.innerWidth, height: window.innerHeight };
	const conditions =
		readDeclaredConditions() ??
		(isStateStory ? STATE_CONDITIONS : REST_CONDITIONS);
	const outcomes = await conditions.reduce<Promise<LabelledOutcome[]>>(
		async (previous, condition) => [
			...(await previous),
			{
				label: condition.label,
				outcome: await measureInCondition(
					condition,
					isSlotCheckExempt,
					viewport
				),
			},
		],
		Promise.resolve([])
	);
	const labelsByFailure = new Map<string, string[]>();
	const tokenReads = new Map<string, StyleCheckReport['tokenReads'][number]>();
	for (const { label, outcome } of outcomes) {
		for (const failure of outcome.failures) {
			labelsByFailure.set(failure, [
				...(labelsByFailure.get(failure) ?? []),
				label,
			]);
		}
		for (const tokenRead of outcome.tokenReads) {
			tokenReads.set(tokenRead.join('|'), tokenRead);
		}
	}
	return {
		failures: [
			...findVanishedHeldElements(),
			...Array.from(
				labelsByFailure,
				([failure, labels]) => `${failure} [${labels.join(', ')}]`
			).sort(),
		],
		report: {
			usedRules: await commands.takeRuleUsage(),
			tokenReads: Array.from(tokenReads.values()),
		},
	};
}
