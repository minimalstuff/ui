import { type Radius } from '#components/shared/radius';

export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export type CardTitleSize = 'sm' | 'md';

/** The props of `Card` that `UIProvider` can set for every card below it. */
export type CardDefaults = {
	titleSize?: CardTitleSize;
	padding?: CardPadding;
	/** Corner radius. Absent, it reads the `panel` family (`--ms-radius-panel`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	unstyled?: boolean;
	className?: string;
	/** Class on the header (title, actions and description), when the card has a `title`. */
	headerClassName?: string;
};
