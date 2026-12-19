import { hasModifierKey } from '#components/shared/has_modifier_key';
import type { PanelSide } from '#components/shared/panel_resize/panel_side';
import {
	clampPanelWidth,
	type PanelWidthBounds,
} from '#components/shared/panel_resize/panel_width_bounds';

const KEY_STEP_PX = 16;
const LARGE_KEY_STEP_PX = 64;

type ResizeKey = {
	key: string;
	shiftKey: boolean;
	ctrlKey: boolean;
	altKey: boolean;
	metaKey: boolean;
};

type ResizeKeyParams = {
	event: ResizeKey;
	side: PanelSide;
	currentWidth: number;
	bounds: PanelWidthBounds;
};

/** The width a key press on the handle asks for, `null` for a key it ignores. Arrows move the edge the way they point. */
export function getResizeKeyWidth({
	event,
	side,
	currentWidth,
	bounds,
}: Readonly<ResizeKeyParams>): number | null {
	if (hasModifierKey({ ...event, shiftKey: false })) return null;
	if (event.key === 'Home') return bounds.min;
	if (event.key === 'End') return bounds.max;
	if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return null;

	const wideningKey = side === 'right' ? 'ArrowLeft' : 'ArrowRight';
	const step = event.shiftKey ? LARGE_KEY_STEP_PX : KEY_STEP_PX;
	const change = event.key === wideningKey ? step : -step;
	return clampPanelWidth(currentWidth + change, bounds);
}
