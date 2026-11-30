import { commands } from 'vitest/browser';

import {
	FORCED_STATES,
	type DocumentStyles,
	type ForcedState,
	type StorySnapshot,
	type StyleValues,
} from '#node-scripts/style_snapshot_types.ts';
import { captureDocumentStyles } from '#storybook/style_snapshot/capture_document_styles.ts';
import { keepChangedValues } from '#storybook/style_snapshot/keep_changed_values.ts';
import { omitInitialValues } from '#storybook/style_snapshot/omit_initial_values.ts';
import { settleAnimations } from '#storybook/style_snapshot/settle_animations.ts';
import { waitForQuietDocument } from '#storybook/style_snapshot/wait_for_quiet_document.ts';

async function captureForcedState(
	state: ForcedState,
	restStyles: DocumentStyles
): Promise<DocumentStyles> {
	await commands.forceStoryPseudoState(state);
	settleAnimations();
	const changedStyles = keepChangedValues(captureDocumentStyles(), restStyles);
	await commands.clearStoryPseudoStates();
	return changedStyles;
}

async function captureForcedStates(
	restStyles: DocumentStyles
): Promise<Partial<Record<ForcedState, DocumentStyles>>> {
	return FORCED_STATES.reduce(
		async (capturedStates, state) => ({
			...(await capturedStates),
			[state]: await captureForcedState(state, restStyles),
		}),
		Promise.resolve({})
	);
}

/** Captures the story at rest, then once per forced pseudo-class, one after the other. */
export async function captureStorySnapshot(
	initialValues: StyleValues
): Promise<StorySnapshot> {
	await waitForQuietDocument();
	await document.fonts.ready;
	settleAnimations();
	const restStyles = captureDocumentStyles();
	const states = await captureForcedStates(restStyles);
	return { rest: omitInitialValues(restStyles, initialValues), states };
}
