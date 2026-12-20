import { Button } from '#components/button/button';
import { AnnouncedAndDismissibleExample } from '#components/notice/examples/announced_and_dismissible.example';
import { CustomColourExample } from '#components/notice/examples/custom_colour.example';
import { NarrowExample } from '#components/notice/examples/narrow.example';
import { TonesExample } from '#components/notice/examples/tones.example';
import { Notice } from '#components/notice/notice';
import type { NoticeProps } from '#components/notice/notice';
import { NOTICE_STATES } from '#components/notice/notice.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const DEFAULT_MESSAGE = '2 changes need your attention.';

/** The props of `Notice` the docs set, and the two states that add an action or a close button. */
type NoticeDocsProps = Pick<
	NoticeProps,
	'tone' | 'radius' | 'unstyled' | 'as' | 'icon' | 'children'
> & {
	hasAction?: boolean;
	isDismissible?: boolean;
};

export const noticeDocs = defineComponentDocs<NoticeDocsProps>({
	name: 'Notice',
	section: 'Display',
	summary:
		'A short message on one line, with an optional action and a close button. For an announced message, render it `as="output"` and keep it mounted.',
	nativeElement: 'div',
	render: ({ hasAction, isDismissible, children, ...props }) => (
		<div className="w-[36rem] max-w-full">
			<Notice
				{...props}
				onDismiss={isDismissible ? () => undefined : undefined}
				actions={
					hasAction ? (
						<Button size="sm" variant="outline" color="neutral">
							Review
						</Button>
					) : undefined
				}
			>
				{children ?? DEFAULT_MESSAGE}
			</Notice>
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'children', initial: DEFAULT_MESSAGE },
		{
			kind: 'choice',
			prop: 'tone',
			options: ['info', 'success', 'warning', 'danger'],
		},
		{ kind: 'choice', prop: 'as', options: ['div', 'output', 'section'] },
		{ kind: 'text', prop: 'icon' },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'hasAction' },
		{ kind: 'toggle', prop: 'isDismissible' },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: NOTICE_STATES,
	contrastPairs: ['ink', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Tones',
			description: 'The four tones, with or without an action.',
			component: TonesExample,
			source: EXAMPLE_SOURCES['./examples/tones.example.tsx'],
		},
		{
			name: 'Announced and dismissible',
			description:
				'An `output` notice stays mounted and is emptied on dismiss, so the next message is announced. Focus moves to a sensible element.',
			component: AnnouncedAndDismissibleExample,
			source:
				EXAMPLE_SOURCES['./examples/announced_and_dismissible.example.tsx'],
		},
		{
			name: 'Custom colour',
			description: '`--ms-notice-color` replaces the colour of the tone.',
			component: CustomColourExample,
			source: EXAMPLE_SOURCES['./examples/custom_colour.example.tsx'],
		},
		{
			name: 'Narrow',
			description: 'Without room, the actions wrap below the text.',
			component: NarrowExample,
			source: EXAMPLE_SOURCES['./examples/narrow.example.tsx'],
		},
	],
});
