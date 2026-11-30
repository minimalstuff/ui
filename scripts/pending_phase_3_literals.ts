import type { StylePropertyClass } from '#node-scripts/style_property_classes.ts';

type PendingLiteral = {
	readonly propertyClass: StylePropertyClass;
	readonly value: string | RegExp;
	readonly reason: string;
};

const BORDER_WIDTHS_REASON =
	'phase 3: border, outline and ring widths become the --ms-border-width and --ms-focus-width tokens';
const SHADOWS_REASON =
	'phase 3: shadows become the --ms-shadow-* tokens, composed through --un-shadow';
const DIMENSIONS_REASON =
	'phase 3: component widths and viewport-based heights move to hooks or the written list of component widths';
const EFFECTS_REASON =
	'phase 3: blur, disabled opacity and icon masks become tokens (--ms-backdrop-filter, --ms-disabled-opacity, --ms-icon-*)';
const MOTION_REASON =
	'phase 3: durations, easings, enter offsets and the press scale become the motion tokens';
const SAFE_AREA_REASON =
	'phase 3: spacing written in lengths (safe-area insets, 1px offsets) moves to --ms-spacing steps or hooks';
const TYPOGRAPHY_REASON =
	'phase 4: the Kbd text transform becomes the --ms-kbd-text-transform hook';

/**
 * Literal style values the built stylesheet still carries because their
 * family is migrated to tokens in a later phase. One entry per class and
 * value; the phase that migrates a family deletes its entries.
 */
const PENDING_PHASE_3_LITERALS: readonly PendingLiteral[] = [
	{
		propertyClass: 'border-width',
		value: '-2px',
		reason: BORDER_WIDTHS_REASON,
	},
	{ propertyClass: 'border-width', value: '1px', reason: BORDER_WIDTHS_REASON },
	{
		propertyClass: 'border-width',
		value: '2px solid #0000',
		reason: BORDER_WIDTHS_REASON,
	},
	{ propertyClass: 'border-width', value: '2px', reason: BORDER_WIDTHS_REASON },
	{ propertyClass: 'dimension', value: '1em', reason: DIMENSIONS_REASON },
	{ propertyClass: 'dimension', value: '1px', reason: DIMENSIONS_REASON },
	{ propertyClass: 'dimension', value: '22.5rem', reason: DIMENSIONS_REASON },
	{ propertyClass: 'dimension', value: '22rem', reason: DIMENSIONS_REASON },
	{ propertyClass: 'dimension', value: '26.25rem', reason: DIMENSIONS_REASON },
	{ propertyClass: 'dimension', value: '32.5rem', reason: DIMENSIONS_REASON },
	{ propertyClass: 'dimension', value: '80px', reason: DIMENSIONS_REASON },
	{ propertyClass: 'dimension', value: '85svh', reason: DIMENSIONS_REASON },
	{
		propertyClass: 'dimension',
		value:
			'calc(100dvh - var(--ms-keyboard-inset,0px) - env(safe-area-inset-top))',
		reason: DIMENSIONS_REASON,
	},
	{
		propertyClass: 'dimension',
		value: 'calc(100dvh - var(--ms-keyboard-inset,0px))',
		reason: DIMENSIONS_REASON,
	},
	{
		propertyClass: 'dimension',
		value:
			'calc(100dvh - var(--ms-toast-offset-top,calc(1rem + env(safe-area-inset-top))) - var(--ms-toast-offset-bottom,calc(1rem + env(safe-area-inset-bottom))))',
		reason: DIMENSIONS_REASON,
	},
	{
		propertyClass: 'dimension',
		value:
			'calc(100vh - 10rem - env(safe-area-inset-top) - env(safe-area-inset-bottom))',
		reason: DIMENSIONS_REASON,
	},
	{
		propertyClass: 'dimension',
		value:
			'calc(100vh - 4rem - env(safe-area-inset-top) - env(safe-area-inset-bottom))',
		reason: DIMENSIONS_REASON,
	},
	{
		propertyClass: 'dimension',
		value: 'max(2.5rem,var(--ms-control-min-height,0px))',
		reason: DIMENSIONS_REASON,
	},
	{
		propertyClass: 'dimension',
		value:
			'min(40rem,calc(100vh - 10rem - env(safe-area-inset-top) - env(safe-area-inset-bottom)))',
		reason: DIMENSIONS_REASON,
	},
	{
		propertyClass: 'dimension',
		value:
			'min(var(--ms-sheet-height,85svh),calc(100dvh - var(--ms-keyboard-inset,0px) - env(safe-area-inset-top)))',
		reason: DIMENSIONS_REASON,
	},
	{ propertyClass: 'effect', value: '.4', reason: EFFECTS_REASON },
	{ propertyClass: 'effect', value: '.5', reason: EFFECTS_REASON },
	{ propertyClass: 'effect', value: '100% 100%', reason: EFFECTS_REASON },
	{ propertyClass: 'effect', value: 'blur(12px)', reason: EFFECTS_REASON },
	{ propertyClass: 'effect', value: 'blur(8px)', reason: EFFECTS_REASON },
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
	{ propertyClass: 'motion', value: '.95', reason: MOTION_REASON },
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
		propertyClass: 'shadow',
		value: '0 0 var(--un-shadow-color,#0000)',
		reason: SHADOWS_REASON,
	},
	{
		propertyClass: 'shadow',
		value:
			'0 10px 15px -3px var(--un-shadow-color,#0000001a),0 4px 6px -4px var(--un-shadow-color,#0000001a)',
		reason: SHADOWS_REASON,
	},
	{
		propertyClass: 'shadow',
		value:
			'0 1px 3px 0 var(--un-shadow-color,#0000001a),0 1px 2px -1px var(--un-shadow-color,#0000001a)',
		reason: SHADOWS_REASON,
	},
	{
		propertyClass: 'shadow',
		value: '0 25px 50px -12px var(--un-shadow-color,#00000040)',
		reason: SHADOWS_REASON,
	},
	{
		propertyClass: 'shadow',
		value:
			'var(--un-ring-inset,) 0 0 0 calc(0px + var(--un-ring-offset-width)) var(--un-ring-color,currentColor)',
		reason: SHADOWS_REASON,
	},
	{
		propertyClass: 'shadow',
		value:
			'var(--un-ring-inset,) 0 0 0 calc(2px + var(--un-ring-offset-width)) var(--un-ring-color,currentColor)',
		reason: SHADOWS_REASON,
	},
	{
		propertyClass: 'shadow',
		value:
			'var(--un-ring-inset,) 0 0 0 var(--un-ring-offset-width) var(--un-ring-offset-color)',
		reason: SHADOWS_REASON,
	},
	{ propertyClass: 'spacing', value: '-1px', reason: SAFE_AREA_REASON },
	{
		propertyClass: 'spacing',
		value: 'calc(.5rem + env(safe-area-inset-bottom))',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'calc(.5rem + env(safe-area-inset-left))',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'calc(.5rem + env(safe-area-inset-right))',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'calc(.5rem + env(safe-area-inset-top))',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'calc(3rem + env(safe-area-inset-bottom))',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'calc(3rem + env(safe-area-inset-top))',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'calc(5rem + env(safe-area-inset-bottom))',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'calc(5rem + env(safe-area-inset-top))',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'env(safe-area-inset-bottom)',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'env(safe-area-inset-left)',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'env(safe-area-inset-right)',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'env(safe-area-inset-top)',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'max(.5rem,env(safe-area-inset-left))',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'max(.5rem,env(safe-area-inset-right))',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'max(.75rem,env(safe-area-inset-left))',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value: 'max(.75rem,env(safe-area-inset-right))',
		reason: SAFE_AREA_REASON,
	},
	{
		propertyClass: 'spacing',
		value:
			'max(0px,calc(env(safe-area-inset-bottom) - var(--ms-keyboard-inset,0px)))',
		reason: SAFE_AREA_REASON,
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
