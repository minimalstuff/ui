import {
	CharacterCountBase,
	type CharacterCountProps,
} from '#components/character_count/character_count_base';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { CharacterCountProps } from '#components/character_count/character_count_base';
export type { CharacterCountDefaults } from '#components/character_count/character_count_defaults';

/** The counter of a text field. `UIProvider` can set its `unstyled` and `className` for every counter below it. */
export function CharacterCount(
	characterCountProps: Readonly<CharacterCountProps>
) {
	const mergedProps = useComponentDefaults(
		'CharacterCount',
		characterCountProps
	);

	return <CharacterCountBase {...mergedProps} />;
}
