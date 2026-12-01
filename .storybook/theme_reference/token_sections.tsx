import { HEADING_ID_PREFIX } from '#storybook/theme_reference/family_index';
import type { Backdrops } from '#storybook/theme_reference/token_row';
import { TokenTable } from '#storybook/theme_reference/token_table';
import type { ReferenceSection } from '#theme/reference/theme_reference_types.ts';

type TokenSectionsProps = {
	sections: readonly ReferenceSection[];
	backdrops: Backdrops;
};

/** One heading and one table per family of the contract. */
export const TokenSections = ({
	sections,
	backdrops,
}: Readonly<TokenSectionsProps>) => (
	<>
		{sections.map((section) => (
			<section
				key={section.id}
				aria-labelledby={`${HEADING_ID_PREFIX}${section.id}`}
			>
				<h3 id={`${HEADING_ID_PREFIX}${section.id}`} tabIndex={-1}>
					{section.label}
				</h3>
				<TokenTable
					label={section.label}
					headingId={`${HEADING_ID_PREFIX}${section.id}`}
					tokens={section.tokens}
					backdrops={backdrops}
				/>
			</section>
		))}
	</>
);
