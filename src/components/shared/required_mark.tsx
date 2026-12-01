import { FIELD_REQUIRED_MARK } from '#components/shared/field_styles';
import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';

/** Visual asterisk hidden from assistive technology; the native `required` attribute conveys the state. */
export function RequiredMark({ slot }: Readonly<{ slot?: UISlotName }>) {
	return (
		<span
			className={FIELD_REQUIRED_MARK}
			aria-hidden="true"
			{...(slot && slotAttribute(slot))}
		>
			*
		</span>
	);
}
