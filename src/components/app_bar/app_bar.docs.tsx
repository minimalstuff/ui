import { AppBar } from '#components/app_bar/app_bar';
import type { AppBarDefaults, AppBarProps } from '#components/app_bar/app_bar';
import { APP_BAR_STATES } from '#components/app_bar/app_bar.states';
import { MediumExample } from '#components/app_bar/examples/medium.example';
import { StackedBelowMdExample } from '#components/app_bar/examples/stacked_below_md.example';
import { UnstyledExample } from '#components/app_bar/examples/unstyled.example';
import { WithHomeLinkExample } from '#components/app_bar/examples/with_home_link.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

/** The props of `AppBar` the docs set, and the three states that fill a slot. */
type AppBarDocsProps = AppBarDefaults &
	Pick<AppBarProps, 'start' | 'title' | 'end'> & {
		hasStart?: boolean;
		hasTitle?: boolean;
		hasEnd?: boolean;
	};

export const appBarDocs = defineComponentDocs<AppBarDocsProps>({
	name: 'AppBar',
	section: 'Display',
	summary:
		'A thin application bar: `start` on the left, a centered `title` and `end` on the right. It is a plain `<header>`, not a toolbar: put your own links and buttons in the slots.',
	nativeElement: 'header',
	render: ({ hasStart, hasTitle, hasEnd, ...props }) => (
		<article className="w-96">
			<AppBar
				{...props}
				start={hasStart ? 'Back' : props.start}
				title={hasTitle ? 'Page title' : props.title}
				end={hasEnd ? 'Menu' : props.end}
			/>
		</article>
	),
	controls: [
		{ kind: 'text', prop: 'start', initial: 'Back' },
		{ kind: 'text', prop: 'title', initial: 'Page title' },
		{ kind: 'text', prop: 'end', initial: 'Menu' },
		{ kind: 'text', prop: 'startClassName' },
		{ kind: 'text', prop: 'titleClassName' },
		{ kind: 'text', prop: 'endClassName' },
		{ kind: 'choice', prop: 'size', options: ['sm', 'md'] },
		{
			kind: 'choice',
			prop: 'stackBelow',
			options: ['md', 'lg', 'xl', 'never'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: APP_BAR_STATES,
	contrastPairs: ['ink'],
	examples: [
		{
			name: 'With a home link',
			description:
				'A link at the start and a theme toggle at the end: the bar is a `banner` landmark.',
			component: WithHomeLinkExample,
			source: EXAMPLE_SOURCES['./examples/with_home_link.example.tsx'],
		},
		{
			name: 'Medium',
			description:
				'`md` is a taller bar, for 32px controls such as a default-size `IconButton`.',
			component: MediumExample,
			source: EXAMPLE_SOURCES['./examples/medium.example.tsx'],
		},
		{
			name: 'Stacked below md',
			description:
				'Below `md` (768px) the title sits on its own row under start and end; from `md` up it is centred between them. `stackBelow` picks the breakpoint.',
			component: StackedBelowMdExample,
			source: EXAMPLE_SOURCES['./examples/stacked_below_md.example.tsx'],
		},
		{
			name: 'Unstyled',
			description: 'Your classes lay the three slots out.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
