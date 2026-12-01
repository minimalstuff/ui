import { type AlertTone } from '#components/alert/alert_tone';
import { type Radius } from '#components/shared/radius';

/** The props of `Alert` that `UIProvider` can set for every alert below it. */
export type AlertDefaults = {
	/** Colour and default icon of the alert. Defaults to `'info'`. */
	tone?: AlertTone;
	/** Corner radius. `full` caps at `lg`. Absent, it reads the `panel` family (`--ms-radius-panel`). */
	radius?: Radius;
	/**
	 * Strips surface, border, padding, radius, font size, tone colours and the
	 * default icon. Keeps the layout, the bold title and the actions row.
	 */
	unstyled?: boolean;
	/** Class on the alert box. */
	className?: string;
	/** Class on the bold first line. */
	titleClassName?: string;
	/** Class on the row of buttons under the text. */
	actionsClassName?: string;
	/** Class on the close button. */
	dismissButtonClassName?: string;
};
