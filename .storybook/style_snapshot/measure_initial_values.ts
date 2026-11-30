import type { StyleValues } from '#node-scripts/style_snapshot_types.ts';
import { readStyleValues } from '#storybook/style_snapshot/capture_document_styles.ts';

/**
 * Computed value of every captured property on an element styled `all: initial`.
 * The probe sits on `html`, outside the `body` walk, and is removed right away.
 */
export function measureInitialValues(): StyleValues {
	const probe = document.createElement('div');
	probe.style.setProperty('all', 'initial');
	document.documentElement.append(probe);
	const initialValues = readStyleValues(getComputedStyle(probe));
	probe.remove();
	return initialValues;
}
