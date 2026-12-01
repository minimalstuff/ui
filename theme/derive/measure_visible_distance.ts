import { compositeOver } from '#theme/derive/composite_over.ts';
import { deltaEOk } from '#theme/derive/delta_e_ok.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { readDefaultColor } from '#theme/derive/read_default_color.ts';
import { colorTokenName, type ColorMode } from '#theme/token_names.ts';

const BACKDROP_ROLES = ['surface', 'surface-overlay'] as const;

/**
 * How far apart two colours look in a mode (deltaE_ok). A translucent colour
 * is judged as it is seen: laid over the default surface and the default
 * overlay surface, the two it is drawn on, keeping the larger distance. Two
 * opaque colours are compared as they are.
 */
export function measureVisibleDistance(
	first: Readonly<OklabColor>,
	second: Readonly<OklabColor>,
	mode: ColorMode
): number {
	if (first.alpha === 1 && second.alpha === 1) return deltaEOk(first, second);
	const distances = BACKDROP_ROLES.map((role) => {
		const backdrop = readDefaultColor(colorTokenName(role), mode);
		return deltaEOk(
			compositeOver(first, backdrop),
			compositeOver(second, backdrop)
		);
	});
	return Math.max(...distances);
}
