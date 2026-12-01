import { fromOklch } from '#theme/derive/from_oklch.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { srgbToOklab } from '#theme/derive/srgb_to_oklab.ts';
import { UnparsableColorError } from '#theme/derive/unparsable_color_error.ts';

const OKLCH_PATTERN = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*\)$/;
const HEX_PATTERN = /^#([\da-f]{3}|[\da-f]{6})$/i;
const PERCENT = 100;
const HEX_RADIX = 16;
const SHORT_HEX_LENGTH = 3;
const HEX_CHANNEL_STARTS = [0, 2, 4] as const;

function expandHex(digits: string): string {
	if (digits.length !== SHORT_HEX_LENGTH) return digits;
	return Array.from(digits, (digit) => digit + digit).join('');
}

function parseHex(digits: string): OklabColor {
	const expanded = expandHex(digits);
	const [red, green, blue] = HEX_CHANNEL_STARTS.map((start) =>
		Number.parseInt(expanded.slice(start, start + 2), HEX_RADIX)
	);
	return srgbToOklab(red, green, blue);
}

/** An opaque colour written as `oklch(54.6% 0.245 262.881)`, `#fff` or `#ffffff`, the forms the presetWind4 palette uses. */
export function parseColor(value: string): OklabColor {
	const text = value.trim();
	const oklch = OKLCH_PATTERN.exec(text);
	if (oklch) {
		return fromOklch({
			lightness: Number(oklch[1]) / (oklch[2] === '%' ? PERCENT : 1),
			chroma: Number(oklch[3]),
			hue: Number(oklch[4]),
			alpha: 1,
		});
	}
	const hex = HEX_PATTERN.exec(text);
	if (hex) return parseHex(hex[1]);
	throw new UnparsableColorError(value);
}
