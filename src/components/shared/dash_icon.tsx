import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';

/** Dash drawn inside a mixed-state checkbox-style box (`Checkbox` when `indeterminate`); `slot` names it for the component that draws it. */
export const DashIcon = ({ slot }: Readonly<{ slot: UISlotName }>) => (
	<span
		aria-hidden="true"
		className="ms-icon-checkbox-indeterminate ms-h-3 ms-w-3 ms-text-on-selected"
		{...slotAttribute(slot)}
	/>
);
