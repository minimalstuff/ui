import type { StylePropertyClass } from '#node-scripts/style_property_classes.ts';

type PendingLiteral = {
	readonly propertyClass: StylePropertyClass;
	readonly value: string | RegExp;
	readonly reason: string;
};

const TYPOGRAPHY_REASON =
	'phase 4: the Kbd text transform becomes the --ms-kbd-text-transform hook';

/**
 * Literal style values the built stylesheet still carries because their
 * component hook comes in phase 4. One entry per class and value; the phase
 * that adds a hook deletes its entry.
 */
const PENDING_PHASE_4_LITERALS: readonly PendingLiteral[] = [
	{
		propertyClass: 'typography',
		value: 'uppercase',
		reason: TYPOGRAPHY_REASON,
	},
];

export function isPendingPhase4Literal(
	propertyClass: StylePropertyClass,
	value: string
): boolean {
	return PENDING_PHASE_4_LITERALS.some(
		(pending) =>
			pending.propertyClass === propertyClass &&
			(typeof pending.value === 'string'
				? pending.value === value
				: pending.value.test(value))
	);
}
