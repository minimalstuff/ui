import { ButtonBase, type ButtonProps } from '#components/button/button_base';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type {
	ButtonColor,
	ButtonProps,
	ButtonVariant,
} from '#components/button/button_base';
export type { ButtonDefaults } from '#components/button/button_defaults';

/**
 * A button. `UIProvider` can set its look and layout for every button below it
 * (`components={{ Button: { size: 'sm' } }}`); an instance prop wins.
 */
export function Button(buttonProps: Readonly<ButtonProps>) {
	const mergedProps = useComponentDefaults('Button', buttonProps);

	return <ButtonBase {...mergedProps} />;
}
