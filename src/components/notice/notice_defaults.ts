import { type AlertTone } from '#components/alert/alert_tone';
import { type Radius } from '#components/shared/radius';

/** The props of `Notice` that `UIProvider` can set for every notice below it. */
export type NoticeDefaults = {
	/**
	 * Colour of the icon and the outline, and default icon. Defaults to
	 * `'info'`. For any other colour, set `--ms-notice-color` on the notice.
	 */
	tone?: AlertTone;
	/** Corner radius. `full` caps at `lg`. Absent, it reads the `panel` family (`--ms-radius-panel`). */
	radius?: Radius;
	/**
	 * Strips surface, outline, padding, radius, font size, colours and the
	 * default icon. Keeps the one-line layout.
	 */
	unstyled?: boolean;
	/** Class on the notice box. */
	className?: string;
	/** Class on the text. */
	contentClassName?: string;
	/** Class on the wrapper of the buttons after the text. */
	actionsClassName?: string;
	/** Class on the close button. */
	dismissButtonClassName?: string;
};
