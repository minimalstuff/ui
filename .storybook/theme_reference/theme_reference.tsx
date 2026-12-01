import '#storybook/theme_reference/theme_reference.css';

import { useDeferredValue, useMemo, useState } from 'react';

import { FamilyIndex } from '#storybook/theme_reference/family_index';
import { filterReference } from '#storybook/theme_reference/filter_reference.ts';
import {
	HOOKS_SECTION_ID,
	HookSections,
} from '#storybook/theme_reference/hook_sections';
import { TokenFilter } from '#storybook/theme_reference/token_filter';
import { TokenSections } from '#storybook/theme_reference/token_sections';
import type { ThemeReference as ThemeReferenceData } from '#theme/reference/theme_reference_types.ts';

type ThemeReferenceProps = {
	reference: ThemeReferenceData;
};

const OVERLAY_SURFACE = '--ms-color-surface-overlay';

function findBackdrops(reference: Readonly<ThemeReferenceData>) {
	const overlay = reference.sections
		.flatMap(({ tokens }) => tokens)
		.find(({ name }) => name === OVERLAY_SURFACE);
	return { light: overlay?.light ?? 'white', dark: overlay?.dark ?? 'black' };
}

/**
 * The contract of the Theme page: a filter, an index by family, one table per
 * family and one per component with hooks, all rendered from the manifest.
 */
export function ThemeReference({ reference }: Readonly<ThemeReferenceProps>) {
	const [query, setQuery] = useState('');
	const deferredQuery = useDeferredValue(query);
	const view = useMemo(
		() => filterReference(reference, deferredQuery),
		[reference, deferredQuery]
	);
	const backdrops = useMemo(() => findBackdrops(reference), [reference]);
	const entries = [
		...view.sections.map(({ id, label, tokens }) => ({
			id,
			label,
			count: tokens.length,
		})),
		...(view.hookCount === 0
			? []
			: [
					{
						id: HOOKS_SECTION_ID,
						label: 'Component hooks',
						count: view.hookCount,
					},
				]),
	];
	const summary = `${view.tokenCount} tokens and ${view.hookCount} hooks match.`;

	return (
		<div className="theme-ref">
			<TokenFilter query={query} onQueryChange={setQuery} summary={summary} />
			<FamilyIndex entries={entries} />
			<TokenSections sections={view.sections} backdrops={backdrops} />
			{view.hookCount > 0 && <HookSections groups={view.hookGroups} />}
		</div>
	);
}
