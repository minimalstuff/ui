import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';

/** Checkmark drawn inside a selected checkbox-style box (`Checkbox`, `CheckboxOptionRow`); `slot` names it for the component that draws it. */
export const CheckmarkIcon = ({ slot }: Readonly<{ slot: UISlotName }>) => (
	<span
		aria-hidden="true"
		className="ms-icon-checkbox-check ms-h-3 ms-w-3 ms-text-on-selected"
		{...slotAttribute(slot)}
	/>
);
