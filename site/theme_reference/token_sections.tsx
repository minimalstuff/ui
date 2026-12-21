import { HEADING_ID_PREFIX } from '#site/theme_reference/family_index.tsx';
import type { Backdrops } from '#site/theme_reference/token_row.tsx';
import { TokenTable } from '#site/theme_reference/token_table.tsx';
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
