import { commands } from 'vitest/browser';

import type { TokenRead } from '#node-scripts/style_check_report.ts';
import type { LibraryDeclaration } from '#node-scripts/style_check_types.ts';
import { classifyProperty } from '#node-scripts/style_property_classes.ts';
import { findLocallyOverridden } from '#storybook/style_check/find_locally_overridden.ts';
import { isDressingDeclaration } from '#storybook/style_check/is_dressing_declaration.ts';
import {
	judgeDeclaration,
	type DeclarationVerdict,
} from '#storybook/style_check/judge_declaration.ts';
import { listTokenReads } from '#storybook/style_check/list_token_reads.ts';
import {
	buildDeclarationKey,
	readDeclarationValues,
} from '#storybook/style_check/read_declaration_values.ts';
import {
	isDeclarationException,
	isSlotException,
} from '#storybook/style_check/style_check_exceptions.ts';
import { tagLibraryElements } from '#storybook/style_check/tag_library_elements.ts';
import { untagLibraryElements } from '#storybook/style_check/untag_library_elements.ts';
import { withProbeTheme } from '#storybook/style_check/with_probe_theme.ts';
import { settleAnimations } from '#storybook/style_snapshot/settle_animations.ts';

export type ConditionOutcome = {
	readonly failures: readonly string[];
	readonly tokenReads: readonly TokenRead[];
};

export type MeasureOptions = {
	readonly isSlotCheckExempt: boolean;
	/** The browser forces the system colours: only the rules written for that mode can be told from the probe. */
	readonly isForcedColors: boolean;
};

const FORCED_COLORS_QUERY = 'forced-colors';
const SLOT_ATTRIBUTE = 'data-ms-slot';
const NO_SLOT = '(no slot)';

function isStyleDeclaration(
	declaration: Readonly<LibraryDeclaration>
): boolean {
	return classifyProperty(declaration.property) !== 'structure';
}

function describeElement(element: Element | undefined): string {
	if (!element) return '(removed)';
	return `<${element.localName} class="${element.getAttribute('class') ?? ''}">`;
}

type ProbeReading = {
	readonly probeValues: ReadonlyMap<string, string | undefined>;
	readonly overriddenKeys: ReadonlySet<string>;
};

const FAILING_VERDICTS = new Set<DeclarationVerdict>([
	'unclassified',
	'hard-coded',
	'token-without-effect',
]);

function findProbeFailures(
	elements: ReadonlyMap<number, Element>,
	winners: readonly LibraryDeclaration[],
	defaultValues: ReadonlyMap<string, string | undefined>,
	reading: ProbeReading,
	runtimeTokens: ReadonlySet<string>
): string[] {
	const failures: string[] = [];
	for (const declaration of winners) {
		const key = buildDeclarationKey(declaration);
		const defaultValue = defaultValues.get(key);
		const probeValue = reading.probeValues.get(key);
		if (defaultValue === undefined || probeValue === undefined) continue;
		const verdict = judgeDeclaration({
			property: declaration.property,
			authoredValue: declaration.value,
			defaultValue,
			probeValue,
			runtimeTokens,
			isOverriddenLocally: reading.overriddenKeys.has(key),
		});
		if (!FAILING_VERDICTS.has(verdict)) continue;
		if (isDeclarationException(declaration.selector, declaration.property)) {
			continue;
		}
		const slot =
			elements.get(declaration.elementId)?.getAttribute(SLOT_ATTRIBUTE) ??
			NO_SLOT;
		failures.push(
			`${verdict}: slot ${slot}, ${declaration.selector} { ${declaration.property}: ${declaration.value} }, default ${defaultValue}, probe ${probeValue}`
		);
	}
	return failures;
}

function findSlotFailures(
	elements: ReadonlyMap<number, Element>,
	declarations: readonly LibraryDeclaration[]
): string[] {
	const failures: string[] = [];
	for (const declaration of declarations) {
		if (!isDressingDeclaration(declaration.property, declaration.value))
			continue;
		const element = elements.get(declaration.elementId);
		if (!element?.isConnected || element.hasAttribute(SLOT_ATTRIBUTE)) continue;
		if (isSlotException(declaration.selector)) continue;
		failures.push(
			`no slot: ${describeElement(element)} receives ${declaration.selector} { ${declaration.property}: ${declaration.value} }`
		);
	}
	return failures;
}

/**
 * One look at the story as it stands: the declarations of the library that
 * apply, their computed values under the default theme and under the probe
 * theme, and the slots of the elements they style.
 */
export async function measureCondition(
	options: Readonly<MeasureOptions>
): Promise<ConditionOutcome> {
	const { isSlotCheckExempt, isForcedColors } = options;
	settleAnimations();
	const elements = tagLibraryElements();
	try {
		const declarations = await commands.readLibraryDeclarations();
		const winners = declarations.filter(
			(declaration) =>
				declaration.isWinner &&
				isStyleDeclaration(declaration) &&
				(!isForcedColors || declaration.mediaText.includes(FORCED_COLORS_QUERY))
		);
		const defaultValues = readDeclarationValues(elements, winners);
		const { unprobedTokens } = await commands.readProbeTheme();
		const reading = await withProbeTheme(() => {
			const probeValues = readDeclarationValues(elements, winners);
			const unchanged = winners.filter(
				(declaration) =>
					defaultValues.get(buildDeclarationKey(declaration)) ===
					probeValues.get(buildDeclarationKey(declaration))
			);
			return {
				probeValues,
				overriddenKeys: findLocallyOverridden(elements, unchanged),
			};
		});
		return {
			failures: [
				...findProbeFailures(
					elements,
					winners,
					defaultValues,
					reading,
					new Set(unprobedTokens)
				),
				...(isSlotCheckExempt || isForcedColors
					? []
					: findSlotFailures(elements, declarations)),
			],
			tokenReads: listTokenReads(
				declarations,
				(elementId) =>
					elements.get(elementId)?.getAttribute(SLOT_ATTRIBUTE) ?? NO_SLOT
			),
		};
	} finally {
		untagLibraryElements(elements);
	}
}
