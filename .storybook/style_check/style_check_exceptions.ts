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
const DECLARATION_EXCEPTIONS: readonly DeclarationException[] = [];

type SlotStoryException = {
	readonly storyFileSuffix: string;
	readonly storyName?: string;
	readonly reason: string;
};

/**
 * Rules that style an element which carries no `data-ms-slot`, one entry per
 * selector, one reason each.
 */
const PINNED_CONTENT_REASON =
	'the shell that keeps the SidePanel content at the panel width while the column moves';

const SIDEBAR_PINNED_CONTENT_REASON =
	'the shell that keeps the Sidebar content at its width while the column moves';

const SLOT_EXCEPTIONS: readonly SlotException[] = [
	{ selector: '.ms-sidebar-width', reason: SIDEBAR_PINNED_CONTENT_REASON },
	...['icons', 'rail'].flatMap((mode) =>
		['left', 'right'].map((side) => ({
			selector: `.ms-sidebar-${mode}-width-${side}`,
			reason: SIDEBAR_PINNED_CONTENT_REASON,
		}))
	),
	...['left', 'right'].map((side) => ({
		selector: `.ms-sidebar-inset-${side}`,
		reason: SIDEBAR_PINNED_CONTENT_REASON,
	})),
	...['sm', 'md', 'lg'].map((size) => ({
		selector: `.ms-side-panel-width-${size}`,
		reason: PINNED_CONTENT_REASON,
	})),
	...['left', 'right'].map((side) => ({
		selector: `.ms-side-panel-pinned-inset-${side}`,
		reason: PINNED_CONTENT_REASON,
	})),
];

/**
 * Stories whose own markup carries classes of the library, so the elements
 * the story writes have no slot: the library cannot put one on them. One
 * entry per story file (or story), one reason each.
 */
const SLOT_STORY_EXCEPTIONS: readonly SlotStoryException[] = [
	{
		storyFileSuffix: 'testing/examples.browser.test.tsx',
		storyName: 'should render the Link drawn as a button example of Button',
		reason: 'a link the example styles with buttonClassName, a pure function',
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
