import { type ButtonDefaults } from '#components/button/button_defaults';
import { type CardDefaults } from '#components/card/card_defaults';
import { type CopyButtonDefaults } from '#components/copy_button/copy_button_defaults';
import { type IconButtonDefaults } from '#components/icon_button/icon_button_defaults';
import { type InputDefaults } from '#components/input/input_defaults';
import { type ConfirmModalDefaults } from '#components/modal/confirm_modal_defaults';
import { type ModalDefaults } from '#components/modal/modal_defaults';
import { type SplitButtonDefaults } from '#components/split_button/split_button_defaults';
import { type TabsDefaults } from '#components/tabs/tabs_defaults';
import { type TooltipDefaults } from '#components/tooltip/tooltip_defaults';

/**
 * The defaults `UIProvider` applies per component, keyed by the exported name
 * of the component. Each entry lists the appearance and layout props of that
 * component (`ButtonDefaults`...) and nothing else: no content, state,
 * handler, identity, ARIA or label. Declare an object with
 * `as const satisfies UIComponentDefaults`.
 */
export type UIComponentDefaults = {
	Button?: ButtonDefaults;
	Card?: CardDefaults;
	ConfirmModal?: ConfirmModalDefaults;
	CopyButton?: CopyButtonDefaults;
	IconButton?: IconButtonDefaults;
	Input?: InputDefaults;
	Modal?: ModalDefaults;
	SplitButton?: SplitButtonDefaults;
	Tabs?: TabsDefaults;
	Tooltip?: TooltipDefaults;
};
