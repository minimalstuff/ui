import { InlineCode } from '#site/component_page/inline_code.tsx';
import { PageHeading } from '#site/pages/page_heading.tsx';

type Principle = {
	readonly title: string;
	readonly text: string;
};

/** Drawn from the "Why" section of the README: keep the two in step. */
const PRINCIPLES: readonly Principle[] = [
	{
		title: 'Accessibility comes first',
		text: 'WCAG 2.2 AA (keyboard use, focus, names, screen readers) comes before features. A component that cannot be made accessible is not added.',
	},
	{
		title: 'One set of tokens',
		text: 'Colours, borders and spacing are shared by every component: they change for all of them at once or not at all. A project gives the library its identity through `--ms-*` tokens.',
	},
	{
		title: 'Restyle without a fight',
		text: 'Apps restyle components with `className`, and with `unstyled` and `radius` on most of them. Component styles never depend on the order stylesheets load in.',
	},
	{
		title: 'SSR safe',
		text: 'Importing a component never touches the DOM at module load, so the library works in Vite single-page apps and in server-rendered ones alike.',
	},
	{
		title: 'Pay for what you import',
		text: 'ESM only, one module per component and no side effects beyond CSS: an app bundles only the components it imports.',
	},
	{
		title: 'No silent breakage',
		text: 'A regression reaches every app on its next upgrade, so behaviour is tested in a real browser, in light and dark mode, and every user-visible change is written in the changelog.',
	},
];

const NON_GOALS = [
	'Being a general-purpose design system.',
	'Changing a component structure from the outside: an app that needs another structure uses `unstyled` or its own component.',
	'Other frameworks than React, React before 19, CommonJS, React Native.',
] as const;

export const PrinciplesPage = () => (
	<div className="flex flex-col gap-10">
		<PageHeading title="Principles" eyebrow="Foundations">
			<p className="m-0">
				The library exists so that the author&apos;s apps stop rebuilding their
				own dialogs, menus, comboboxes, toasts and form fields, and their
				keyboard and screen-reader behaviour. These are the choices that follow.
			</p>
		</PageHeading>
		<ol className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(18rem,1fr))] gap-4 p-0">
			{PRINCIPLES.map(({ title, text }, position) => (
				<li
					key={title}
					className="flex flex-col gap-2 rounded-xl border border-[var(--ms-color-border)] bg-[var(--ms-color-surface)] p-5"
				>
					<span
						aria-hidden="true"
						className="text-sm font-semibold text-[var(--ms-color-ink-subtle)]"
					>
						{String(position + 1).padStart(2, '0')}
					</span>
					<h2 className="m-0 text-lg font-semibold">{title}</h2>
					<p className="m-0 text-sm text-[var(--ms-color-ink-muted)]">
						<InlineCode text={text} />
					</p>
				</li>
			))}
		</ol>
		<section className="flex flex-col gap-3">
			<h2 className="m-0 text-xl font-semibold">What it does not try to be</h2>
			<ul className="m-0 flex max-w-3xl flex-col gap-2 pl-6">
				{NON_GOALS.map((goal) => (
					<li key={goal}>
						<InlineCode text={goal} />
					</li>
				))}
			</ul>
		</section>
	</div>
);
