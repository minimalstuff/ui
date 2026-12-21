import { Button } from '#components/button/button';
import { ClickToCopyExample } from '#components/tooltip/examples/click_to_copy.example';
import { DescribeChildExample } from '#components/tooltip/examples/describe_child.example';
import { InsideLandmarkExample } from '#components/tooltip/examples/inside_landmark.example';
import { OnIconButtonExample } from '#components/tooltip/examples/on_icon_button.example';
import { OwnDescriptionExample } from '#components/tooltip/examples/own_description.example';
import { UnstyledExample } from '#components/tooltip/examples/unstyled.example';
import { Tooltip } from '#components/tooltip/tooltip';
import {
	TOOLTIP_STATES,
	type TooltipState,
} from '#components/tooltip/tooltip.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

/** The props of `Tooltip` the docs set: a text for the content, and the behaviours a toggle reaches. */
type TooltipDocsProps = TooltipState & {
	content?: string;
	disabled?: boolean;
	describeChild?: boolean;
};

export const tooltipDocs = defineComponentDocs<TooltipDocsProps>({
	name: 'Tooltip',
	section: 'Overlays',
	summary:
		'A short text on a focusable trigger: it shows on hover (never on touch) and on keyboard focus, and Escape dismisses it. `temporaryContent` shows after a click and is announced through a polite status region.',
	nativeElement: 'span',
	render: ({ content = 'Tooltip text', ...props }) => (
		<div className="p-6">
			<Tooltip {...props} content={content}>
				<Button variant="outline" color="neutral">
					Hover me
				</Button>
			</Tooltip>
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'content', initial: 'Helpful text' },
		{
			kind: 'choice',
			prop: 'position',
			options: ['top', 'bottom', 'left', 'right'],
		},
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'hoverable' },
		{ kind: 'toggle', prop: 'describeChild' },
		{ kind: 'toggle', prop: 'disabled' },
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'panelClassName' },
	],
	states: TOOLTIP_STATES,
	contrastPairs: ['ink'],
	examples: [
		{
			name: 'On an icon button',
			description:
				'Focus the button to show the tooltip, Escape hides it. The button is described by the tooltip because its text differs from its name.',
			component: OnIconButtonExample,
			source: EXAMPLE_SOURCES['./examples/on_icon_button.example.tsx'],
		},
		{
			name: 'With its own description',
			description:
				'The tooltip adds itself to the `aria-describedby` of the trigger and leaves the description the trigger already has.',
			component: OwnDescriptionExample,
			source: EXAMPLE_SOURCES['./examples/own_description.example.tsx'],
		},
		{
			name: 'Describing the trigger',
			description:
				'A tooltip that repeats the name of the trigger does not describe it, so a screen reader does not say it twice; `describeChild` forces it.',
			component: DescribeChildExample,
			source: EXAMPLE_SOURCES['./examples/describe_child.example.tsx'],
		},
		{
			name: 'Inside a landmark',
			description:
				'The tooltip renders inside the closest landmark or dialog of its trigger, so it stays inside a region and above an open modal.',
			component: InsideLandmarkExample,
			source: EXAMPLE_SOURCES['./examples/inside_landmark.example.tsx'],
		},
		{
			name: 'Click to copy',
			description:
				'`showOnClick` shows `temporaryContent` after a click or Enter, and a screen reader announces it.',
			component: ClickToCopyExample,
			source: EXAMPLE_SOURCES['./examples/click_to_copy.example.tsx'],
		},
		{
			name: 'Unstyled',
			description:
				'`unstyled` strips the bubble and its arrow, `panelClassName` styles it.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
