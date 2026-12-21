import { CopyButton } from '#components/copy_button/copy_button';
import { OVERVIEW_GROUPS } from '#site/overview/overview_groups.ts';
import { OverviewSection } from '#site/overview/overview_section.tsx';
import { toSlug } from '#site/registry/build_navigation.ts';
import { buildPagePath } from '#site/routing/parse_route.ts';
import { findSitePage } from '#site/routing/site_pages.ts';
import { LinkButton } from '#site/shell/link_button.tsx';

const INSTALL_COMMAND = 'pnpm add @minimalstuff/ui';

const COMPONENT_COUNT = OVERVIEW_GROUPS.reduce(
	(total, group) => total + group.entries.length,
	0
);

const FACTS = [
	{
		value: String(COMPONENT_COUNT),
		label: 'Components, grouped by what they do',
	},
	{
		value: 'WCAG 2.2 AA',
		label: 'Keyboard, focus, names and screen readers first',
	},
	{ value: 'Light + dark', label: 'Every component is checked in both modes' },
	{
		value: 'Tree-shaken',
		label: 'One module per component: pay for what you import',
	},
] as const;

const FIRST_GROUP_ANCHOR = `#${toSlug(OVERVIEW_GROUPS[0].label)}`;

const Facts = () => (
	<ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-3 p-0">
		{FACTS.map(({ value, label }) => (
			<li
				key={label}
				className="flex flex-col gap-1 rounded-xl border border-[var(--ms-color-border)] bg-[var(--ms-color-surface)] p-4"
			>
				<strong className="text-lg">{value}</strong>
				<span className="text-sm text-[var(--ms-color-ink-muted)]">
					{label}
				</span>
			</li>
		))}
	</ul>
);

const InstallCommand = () => (
	<div className="flex items-center gap-2 rounded-lg border border-[var(--ms-color-border)] bg-[var(--ms-color-surface)] py-1 pr-1 pl-3">
		<code className="text-sm">{INSTALL_COMMAND}</code>
		<CopyButton value={INSTALL_COMMAND} />
	</div>
);

export function OverviewPage() {
	const generator = findSitePage('theme-generator');

	return (
		<div className="flex flex-col gap-10">
			<header className="flex flex-col items-start gap-4">
				<h1 className="m-0 max-w-3xl text-4xl font-semibold">
					A small, unambitious React component library.
				</h1>
				<p className="m-0 max-w-2xl text-lg text-[var(--ms-color-ink-muted)]">
					Styled with UnoCSS, themed with <code>--ms-*</code> tokens, accessible
					before anything else. Shared by about fifteen apps, public for anyone.
				</p>
				<div className="flex flex-wrap items-center gap-3">
					<InstallCommand />
					<LinkButton isPrimary href={FIRST_GROUP_ANCHOR}>
						Browse components
					</LinkButton>
					<LinkButton
						href={buildPagePath(generator.path, import.meta.env.BASE_URL)}
					>
						Theme it
					</LinkButton>
				</div>
			</header>
			<Facts />
			{OVERVIEW_GROUPS.map((group) => (
				<div
					key={group.label}
					id={toSlug(group.label)}
					className="scroll-mt-20"
				>
					<OverviewSection group={group} />
				</div>
			))}
		</div>
	);
}
