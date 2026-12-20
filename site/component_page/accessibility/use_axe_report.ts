import type { AxeResults } from 'axe-core';
import { useEffect, useState } from 'react';

import {
	type AxeReport,
	summarizeAxeResults,
} from '#site/component_page/accessibility/summarize_axe_results.ts';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
/** Time for a new theme or mode to reach the styles before they are read. */
const SETTLE_DELAY_MS = 100;

let previousRun: Promise<unknown> = Promise.resolve();

/**
 * axe refuses to run twice at once: each run waits for the one before, and a
 * run nobody waits for anymore is skipped. axe is downloaded with the first one.
 */
function runAfterPrevious(
	container: Element,
	isStale: () => boolean
): Promise<AxeResults | undefined> {
	const run = previousRun.then(async () => {
		if (isStale()) return undefined;
		const { default: axe } = await import('axe-core');
		return axe.run(container, {
			elementRef: true,
			runOnly: { type: 'tag', values: WCAG_TAGS },
		});
	});
	previousRun = run.catch(() => undefined);
	return run;
}

type UseAxeReportReturn = {
	/** Absent while the measure runs. */
	report: AxeReport | undefined;
	hasFailed: boolean;
};

/** The axe report of a container, measured again when `measureKey` changes. */
export function useAxeReport(
	container: Element | null,
	measureKey: string
): UseAxeReportReturn {
	const [measure, setMeasure] = useState<{
		key: string;
		report?: AxeReport;
	}>();

	useEffect(() => {
		if (!container) return;
		let isStale = false;
		const measureContainer = async () => {
			try {
				const results = await runAfterPrevious(container, () => isStale);
				if (results && !isStale) {
					setMeasure({
						key: measureKey,
						report: summarizeAxeResults(results),
					});
				}
			} catch (error) {
				console.error(error);
				if (!isStale) setMeasure({ key: measureKey });
			}
		};
		const timer = setTimeout(() => void measureContainer(), SETTLE_DELAY_MS);
		return () => {
			isStale = true;
			clearTimeout(timer);
		};
	}, [container, measureKey]);

	const isCurrent = measure?.key === measureKey;
	return {
		report: isCurrent ? measure.report : undefined,
		hasFailed: isCurrent && measure.report === undefined,
	};
}
