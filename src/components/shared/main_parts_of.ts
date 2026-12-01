import type { UISlotName } from '#components/shared/ui_slot';
import type { UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';

/**
 * The main parts of one component, as slot to class prop. The slot must be a
 * slot name of the library and the prop a key of the component's defaults
 * type, so a renamed prop or slot fails the type check.
 */
export function mainPartsOf<TName extends keyof UIComponentDefaults>(
	parts: Readonly<
		Partial<
			Record<
				UISlotName,
				Extract<keyof NonNullable<UIComponentDefaults[TName]>, string>
			>
		>
	>
): Readonly<Record<string, string>> {
	return parts;
}
