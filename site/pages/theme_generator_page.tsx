import { themeReference } from 'virtual:ms-theme-reference';
import { deriveSheet, exampleThemes } from 'virtual:ms-theme-sheets';

import { PageHeading } from '#site/pages/page_heading.tsx';
import { ThemeGenerator } from '#site/theme_generator/theme_generator.tsx';

export const ThemeGeneratorPage = () => (
	<div className="flex flex-col gap-4">
		<PageHeading title="Theme generator" eyebrow="Foundations">
			<p className="m-0">Build a theme and copy the stylesheet that sets it.</p>
		</PageHeading>
		<ThemeGenerator
			reference={themeReference}
			deriveSheet={deriveSheet}
			exampleThemes={exampleThemes}
		/>
	</div>
);
