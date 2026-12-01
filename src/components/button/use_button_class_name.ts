import {
	buildButtonClassName,
	type ButtonClassNameOptions,
} from '#components/button/build_button_class_name';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

/**
 * Like `buttonClassName`, with the `Button` defaults of the nearest
 * `UIProvider` applied: the class string a `Button` rendered here would get.
 * Use it to style a router `<Link>` or an `<a>` as the app's buttons. The pure
 * `buttonClassName` ignores the provider.
 */
export function useButtonClassName(
	options: Readonly<ButtonClassNameOptions> = {}
): string {
	return buildButtonClassName(useComponentDefaults('Button', options));
}
