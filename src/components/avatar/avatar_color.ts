import { type ButtonColor } from '#components/shared/button_styles';

/**
 * A tone of the theme, or `auto` to derive the colour from the name: the same
 * name always gets the same one of six categorical colours.
 */
export type AvatarColor = ButtonColor | 'auto';
