import type { ThemeReference } from '#theme/reference/theme_reference_types.ts';

/** The slots of a component: its own name and the parts named after it. */
export function findComponentSlots(
	slotNames: readonly string[],
	slug: string
): string[] {
	return slotNames.filter(
		(slot) => slot === slug || slot.startsWith(`${slug}-`)
	);
}

/** The theme tokens and component hooks that style a component. */
export function findComponentTokens(
	reference: ThemeReference,
	slots: readonly string[],
	componentName: string
) {
	const tokens = reference.sections
		.flatMap((section) => section.tokens)
		.filter((token) => token.slots.some((slot) => slots.includes(slot)));
	const mentionsComponent = new RegExp(`\\b${componentName}\\b`);
	const hooks = reference.hookGroups
		.filter((group) => mentionsComponent.test(group.component))
		.flatMap((group) => group.hooks);
	return { tokens, hooks };
}
