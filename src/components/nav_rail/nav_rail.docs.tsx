import { AvatarButtonOnGlassRailExample } from '#components/nav_rail/examples/avatar_button_on_glass_rail.example';
import { FullRailExample } from '#components/nav_rail/examples/full_rail.example';
import { GlassExample } from '#components/nav_rail/examples/glass.example';
import { ScrollsWhenTooShortExample } from '#components/nav_rail/examples/scrolls_when_too_short.example';
import { NavRail } from '#components/nav_rail/nav_rail';
import {
	NAV_RAIL_STATES,
	type NavRailState,
} from '#components/nav_rail/nav_rail.states';
import { NavRailLink } from '#components/nav_rail/nav_rail_link';
import { defineComponentDocs } from '#site/docs_format.ts';
import { stayOnPage } from '#site/stay_on_page.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const LINKS = [
	{ label: 'Home', icon: 'ms-icon-info' },
	{ label: 'Search', icon: 'ms-icon-success' },
	{ label: 'Profile', icon: 'ms-icon-warning' },
] as const;

export const navRailDocs = defineComponentDocs<NavRailState>({
	name: 'NavRail',
	section: 'Display',
	summary:
		'A vertical navigation rail for the top-level destinations on a wide screen, the sibling of `TabBar`: a `nav` landmark holding `NavRailLink`s, `NavRailButton`s and `NavRailMenu`s, with an optional `header` and a `footer` pinned to the bottom. It scrolls when it is taller than its parent.',
	nativeElement: 'nav',
	render: ({ currentIndex, hasHeaderAndFooter, ...props }) => (
		<NavRail
			{...props}
			aria-label={`Navigation ${currentIndex ?? 'none'} ${hasHeaderAndFooter ? 'full' : 'list'} ${props.unstyled ? 'unstyled' : 'styled'}`}
			header={hasHeaderAndFooter ? <span>Logo</span> : undefined}
			footer={
				hasHeaderAndFooter ? (
					<NavRailLink href="#" onClick={stayOnPage} icon="ms-icon-info">
						Settings
					</NavRailLink>
				) : undefined
			}
		>
			{LINKS.map(({ label, icon }, index) => (
				<NavRailLink
					key={label}
					href="#"
					onClick={stayOnPage}
					icon={icon}
					aria-current={index === currentIndex ? 'page' : undefined}
				>
					{label}
				</NavRailLink>
			))}
		</NavRail>
	),
	controls: [
		{ kind: 'toggle', prop: 'hasHeaderAndFooter' },
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
	],
	states: NAV_RAIL_STATES,
	contrastPairs: ['ink', 'selected-ink', 'focus'],
	examples: [
		{
			name: 'Header, links and footer',
			description:
				'The footer sits at the bottom, a long label ends with an ellipsis, and the footer menu gives focus back to its button.',
			component: FullRailExample,
			source: EXAMPLE_SOURCES['./examples/full_rail.example.tsx'],
		},
		{
			name: 'Scrolls when too short',
			description:
				'In a short parent the rail scrolls to its footer instead of clipping it.',
			component: ScrollsWhenTooShortExample,
			source: EXAMPLE_SOURCES['./examples/scrolls_when_too_short.example.tsx'],
		},
		{
			name: 'Glass',
			description:
				'`--ms-nav-rail-bg` and `--ms-nav-rail-backdrop-filter` make the rail translucent over a background.',
			component: GlassExample,
			source: EXAMPLE_SOURCES['./examples/glass.example.tsx'],
		},
		{
			name: 'Avatar button on a narrow glass rail',
			description:
				'`--ms-nav-rail-width` narrows the rail, and a `NavRailMenu` shows the user avatar in its pill next to a counter.',
			component: AvatarButtonOnGlassRailExample,
			source:
				EXAMPLE_SOURCES['./examples/avatar_button_on_glass_rail.example.tsx'],
		},
	],
});
