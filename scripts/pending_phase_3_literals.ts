import type { StylePropertyClass } from '#node-scripts/style_property_classes.ts';

type PendingLiteral = {
	readonly propertyClass: StylePropertyClass;
	readonly value: string | RegExp;
	readonly reason: string;
};

const DIMENSIONS_REASON =
	'phase 3b: the 1em box of an icon goes with the --ms-icon-* masks';
const EFFECTS_REASON = 'phase 3b: icon masks become the --ms-icon-* tokens';
const MOTION_REASON =
	'phase 3b: durations, easings and enter offsets become the motion tokens';
const TYPOGRAPHY_REASON =
	'phase 4: the Kbd text transform becomes the --ms-kbd-text-transform hook';

/**
 * Literal style values the built stylesheet still carries because their
 * family is migrated to tokens in a later phase. One entry per class and
 * value; the phase that migrates a family deletes its entries.
 */
const PENDING_PHASE_3_LITERALS: readonly PendingLiteral[] = [
	{ propertyClass: 'dimension', value: '1em', reason: DIMENSIONS_REASON },
	{ propertyClass: 'effect', value: '100% 100%', reason: EFFECTS_REASON },
	{
		propertyClass: 'effect',
		value: /^url\("data:image\/svg\+xml/,
		reason: EFFECTS_REASON,
	},
	{
		propertyClass: 'effect',
		value: 'var(--un-icon) no-repeat',
		reason: EFFECTS_REASON,
	},
	{ propertyClass: 'motion', value: '.15s', reason: MOTION_REASON },
	{
		propertyClass: 'motion',
		value: '.25s ease-out ms-tabs-panel-in',
		reason: MOTION_REASON,
	},
	{ propertyClass: 'motion', value: '.2s', reason: MOTION_REASON },
	{
		propertyClass: 'motion',
		value: '1s linear ms-toast-timer',
		reason: MOTION_REASON,
	},
	{ propertyClass: 'motion', value: '45deg', reason: MOTION_REASON },
	{ propertyClass: 'motion', value: '75ms', reason: MOTION_REASON },
	{ propertyClass: 'motion', value: '95%', reason: MOTION_REASON },
	{
		propertyClass: 'motion',
		value: 'calc(var(--ms-spacing) * -1)',
		reason: MOTION_REASON,
	},
	{
		propertyClass: 'motion',
		value: 'calc(var(--ms-spacing) * -2)',
		reason: MOTION_REASON,
	},
	{
		propertyClass: 'motion',
		value: 'calc(var(--ms-spacing) * -4)',
		reason: MOTION_REASON,
	},
	{
		propertyClass: 'motion',
		value: 'calc(var(--ms-spacing) * 0)',
		reason: MOTION_REASON,
	},
	{
		propertyClass: 'motion',
		value: 'calc(var(--ms-spacing) * 1)',
		reason: MOTION_REASON,
	},
	{
		propertyClass: 'motion',
		value: 'calc(var(--ms-spacing) * 2)',
		reason: MOTION_REASON,
	},
	{
		propertyClass: 'motion',
		value: 'calc(var(--ms-spacing) * 4)',
		reason: MOTION_REASON,
	},
	{
		propertyClass: 'motion',
		value: 'calc(var(--ms-spacing) * 5.25)',
		reason: MOTION_REASON,
	},
	{
		propertyClass: 'typography',
		value: 'uppercase',
		reason: TYPOGRAPHY_REASON,
	},
];

export function isPendingPhase3Literal(
	propertyClass: StylePropertyClass,
	value: string
): boolean {
	return PENDING_PHASE_3_LITERALS.some(
		(pending) =>
			pending.propertyClass === propertyClass &&
			(typeof pending.value === 'string'
				? pending.value === value
				: pending.value.test(value))
	);
}
