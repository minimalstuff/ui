import type { StylePropertyClass } from '#node-scripts/style_property_classes.ts';

type HookFallbackException = {
	readonly hook: string;
	readonly propertyClass: StylePropertyClass;
	readonly fallback: string;
	readonly reason: string;
};

/**
 * The fallbacks of a hook that are a free value rather than a token
 * expression or an admitted constant of their property class (spec 3.6).
 * One entry per hook, class and fallback, each with its reason.
 */
const HOOK_FALLBACK_EXCEPTIONS: readonly HookFallbackException[] = [
	{
		hook: '--ms-toast-timer-opacity',
		propertyClass: 'effect',
		fallback: '.4',
		reason:
			'the opacity of the toast timer bar has no token: it is a fraction of the text colour that is neither the disabled opacity (.5) nor a surface',
	},
	{
		hook: '--ms-kbd-text-transform',
		propertyClass: 'typography',
		fallback: 'uppercase',
		reason:
			'a case transform is a keyword of the property with no token: the hook is how a theme changes it',
	},
	{
		hook: '--ms-sheet-drag-offset',
		propertyClass: 'motion',
		fallback: '0px',
		reason:
			'a bottom sheet at rest has no drag offset: the zero length is structural, the library sets the variable while dragging',
	},
];

export function isHookFallbackException(
	hook: string,
	propertyClass: StylePropertyClass,
	fallback: string
): boolean {
	return HOOK_FALLBACK_EXCEPTIONS.some(
		(exception) =>
			exception.hook === hook &&
			exception.propertyClass === propertyClass &&
			exception.fallback === fallback
	);
}
