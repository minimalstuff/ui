import type { ReactElement } from 'react';

/**
 * An icon: an icon class of your own icon generator (for example UnoCSS
 * `i-mdi-home`), or an element such as an `<svg>`. The library draws it
 * decoratively (hidden from screen readers) at the size of the component.
 */
export type IconValue = string | ReactElement;
