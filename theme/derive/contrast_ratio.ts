import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { oklabToLinearSrgb } from '#theme/derive/oklab_to_linear_srgb.ts';

const RED_WEIGHT = 0.2126;
const GREEN_WEIGHT = 0.7152;
const BLUE_WEIGHT = 0.0722;
const FLARE = 0.05;

function clamp(channel: number): number {
	return Math.min(Math.max(channel, 0), 1);
}

function getRelativeLuminance(color: Readonly<OklabColor>): number {
	const [red, green, blue] = oklabToLinearSrgb(color).map(clamp);
	return RED_WEIGHT * red + GREEN_WEIGHT * green + BLUE_WEIGHT * blue;
}

/** The WCAG contrast ratio of two opaque colours; a colour outside sRGB is clipped, as a display does. */
export function getContrastRatio(
	first: Readonly<OklabColor>,
	second: Readonly<OklabColor>
): number {
	const firstLuminance = getRelativeLuminance(first);
	const secondLuminance = getRelativeLuminance(second);
	const lighter = Math.max(firstLuminance, secondLuminance);
	const darker = Math.min(firstLuminance, secondLuminance);
	return (lighter + FLARE) / (darker + FLARE);
}
