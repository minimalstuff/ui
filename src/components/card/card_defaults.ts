import { type Radius } from '#components/shared/radius';

export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export type CardTitleSize = 'sm' | 'md';

/** The props of `Card` that `UIProvider` can set for every card below it. */
export type CardDefaults = {
	/** Size of the title: use `sm` in narrow containers such as drawers. */
	titleSize?: CardTitleSize;
	/** Space between the border and the content. */
	padding?: CardPadding;
	/** Corner radius. Absent, it reads the `panel` family (`--ms-radius-panel`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Strips surface, border, radius and padding. */
	unstyled?: boolean;
	/** Class on the card. */
	className?: string;
	/** Class on the header (title, actions and description), when the card has a `title`. */
	headerClassName?: string;
};
