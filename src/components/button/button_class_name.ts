import {
	buildButtonClassName,
	type ButtonClassNameOptions,
} from '#components/button/build_button_class_name';

export type { ButtonClassNameOptions } from '#components/button/build_button_class_name';

/**
 * The exact class string `Button` renders, for styling another element as a
 * button, typically a router `<Link>` or an `<a>`. Keyboard focus ring included.
 * For a selected link, add `pressed` and `aria-current`, not `aria-pressed`.
 */
export function buttonClassName(
	options: Readonly<ButtonClassNameOptions> = {}
): string {
	return buildButtonClassName(options);
}
