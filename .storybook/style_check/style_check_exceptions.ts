type DeclarationException = {
	readonly selector: string;
	readonly property: string;
	readonly reason: string;
};

type SlotException = {
	readonly selector: string;
	readonly reason: string;
};

/**
 * Declarations of the library's stylesheet that keep the same computed value
 * under the probe theme although they are not an admitted constant of
 * spec 9.1. One entry per selector and property, one reason each.
 */
const DECLARATION_EXCEPTIONS: readonly DeclarationException[] = [
	{
		selector: '.ms-side-panel-layout-xl',
		property: '--un-shadow',
		reason:
			'PENDING: the story passes the consumer class !shadow-2xl, which wins; the browser did not list that rule among the matches of the element, so the cascade cannot be confirmed',
	},
];

type SlotStoryException = {
	readonly storyFileSuffix: string;
	readonly storyName?: string;
	readonly reason: string;
};

/**
 * Rules that style an element which carries no `data-ms-slot`, one entry per
 * selector, one reason each.
 */
const SLOT_EXCEPTIONS: readonly SlotException[] = [];

/**
 * Stories whose own markup carries classes of the library, so the elements
 * the story writes have no slot: the library cannot put one on them. One
 * entry per story file (or story), one reason each.
 */
const SLOT_STORY_EXCEPTIONS: readonly SlotStoryException[] = [
	{
		storyFileSuffix: 'button/button.stories.tsx',
		storyName: 'Styled Link',
		reason: 'a link the story styles with buttonClassName, a pure function',
	},
	{
		storyFileSuffix:
			'use_keyboard_scrollable/use_keyboard_scrollable.stories.tsx',
		reason: 'a scroll region the story styles with the exported focus classes',
	},
	{
		storyFileSuffix: 'overview/overview.stories.tsx',
		reason:
			'the documentation page writes its cards with classes of the library',
	},
];

export function isDeclarationException(
	selector: string,
	property: string
): boolean {
	return DECLARATION_EXCEPTIONS.some(
		(exception) =>
			exception.selector === selector && exception.property === property
	);
}

export function isSlotException(selector: string): boolean {
	return SLOT_EXCEPTIONS.some((exception) => exception.selector === selector);
}

export function isSlotCheckExempt(
	storyFile: string,
	storyName: string
): boolean {
	return SLOT_STORY_EXCEPTIONS.some(
		(exception) =>
			storyFile.endsWith(exception.storyFileSuffix) &&
			(exception.storyName === undefined || exception.storyName === storyName)
	);
}
