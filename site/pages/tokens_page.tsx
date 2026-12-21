import { themeReference } from 'virtual:ms-theme-reference';
import { exampleThemes } from 'virtual:ms-theme-sheets';

import { InlineCode } from '#site/component_page/inline_code.tsx';
import { PageHeading } from '#site/pages/page_heading.tsx';
import { buildPagePath } from '#site/routing/parse_route.ts';
import { findSitePage } from '#site/routing/site_pages.ts';
import { LinkButton } from '#site/shell/link_button.tsx';
import { ExampleThemeSource } from '#site/theme_reference/example_theme_source.tsx';
import { ThemeReference } from '#site/theme_reference/theme_reference.tsx';

const OVERRIDE_RULES = [
	'**Global theme.** Set the sources (`--ms-light-*`, `--ms-dark-*`) and the tokens without a mode on `:root`.',
	'**Local scope.** Redefine a resolved token (`--ms-color-primary`) on an element. With `derive.css` loaded, add `data-ms-theme="primary"` (a space separated list of groups) to recompute the derived colours of that tone there, and only those.',
	'**State of one component.** Override the token on the element (`[--ms-color-primary-hover:...]`), not with a `hover:` class.',
	'**Base of one element.** A class from your app, through `className`, the provider or a slot class, always wins, provided your stylesheet loads after `style.css`.',
	'**Content rendered elsewhere.** `Modal`, `ConfirmModal`, `Drawer`, `BottomSheet` and `Toaster` render in the page body. `Menu`, `ContextMenu` and `Popover` portal into the closest dialog of their trigger, and `Tooltip` into the closest landmark or dialog, else the page body. A local override reaches them only when your scope contains that portal target.',
	'**Resolved token at the root.** A resolved token on `:root` beats the `.dark` mapping and so applies in both modes. Write only sources on `:root`, as the example themes do.',
] as const;

const EXAMPLE_THEME_PATH = '.storybook/themes/warm.css';

export function TokensPage() {
	const generator = findSitePage('theme-generator');

	return (
		<div className="flex flex-col gap-10">
			<PageHeading title="Theme tokens" eyebrow="Foundations">
				<p className="m-0">
					A project dresses the library with one stylesheet of{' '}
					<code>--ms-*</code> custom properties. This page lists every token of
					that contract, generated from the token manifest the library's own
					stylesheet is generated from, so it cannot drift from the code. Use
					the style theme switch in the top bar to see the whole site under the
					default theme or one of two example themes.
				</p>
			</PageHeading>
			<section className="flex flex-col gap-3">
				<h2 className="m-0 text-xl font-semibold">Override rules</h2>
				<ol className="m-0 flex max-w-3xl flex-col gap-2 pl-6">
					{OVERRIDE_RULES.map((rule) => (
						<li key={rule}>
							<InlineCode text={rule} />
						</li>
					))}
				</ol>
			</section>
			<section className="flex flex-col gap-4">
				<h2 className="m-0 text-xl font-semibold">Contract</h2>
				<ThemeReference reference={themeReference} />
			</section>
			<section className="flex flex-col gap-3">
				<h2 className="m-0 text-xl font-semibold">Example theme</h2>
				<p className="m-0 max-w-3xl text-[var(--ms-color-ink-muted)]">
					Warm and round, complete: it sets the 24 base colours in both modes
					and a token or two of every other family. Load <code>derive.css</code>{' '}
					with it. A second example, compact and angular, is in{' '}
					<code>.storybook/themes/compact.css</code>.
				</p>
				<ExampleThemeSource
					source={exampleThemes.warm}
					path={EXAMPLE_THEME_PATH}
				/>
			</section>
			<aside className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--ms-color-border)] bg-[var(--ms-color-surface)] p-4">
				<div>
					<h2 className="m-0 text-base font-semibold">Theme generator</h2>
					<p className="m-0 text-sm text-[var(--ms-color-ink-muted)]">
						Build a theme and copy the stylesheet that sets it.
					</p>
				</div>
				<LinkButton
					isPrimary
					href={buildPagePath(generator.path, import.meta.env.BASE_URL)}
				>
					Open the generator
				</LinkButton>
			</aside>
		</div>
	);
}
