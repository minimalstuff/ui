import { HEADING_ID_PREFIX } from '#storybook/theme_reference/family_index';
import { HookTable } from '#storybook/theme_reference/hook_table';
import type { ReferenceHookGroup } from '#theme/reference/theme_reference_types.ts';

type HookSectionsProps = {
	groups: readonly ReferenceHookGroup[];
};

export const HOOKS_SECTION_ID = 'hooks';

/** Every component with hooks, one table each, under one heading. */
export const HookSections = ({ groups }: Readonly<HookSectionsProps>) => (
	<section aria-labelledby={`${HEADING_ID_PREFIX}${HOOKS_SECTION_ID}`}>
		<h3 id={`${HEADING_ID_PREFIX}${HOOKS_SECTION_ID}`} tabIndex={-1}>
			Component hooks
		</h3>
		<p>
			A hook is a setting of one component that the library reads and never
			declares: set it on the root, on a scope or on one element. When it is
			unset, the component reads the fallback.
		</p>
		<div className="theme-ref-hook-list">
			{groups.map((group) => (
				<HookTable
					key={group.component}
					component={group.component}
					hooks={group.hooks}
				/>
			))}
		</div>
	</section>
);
