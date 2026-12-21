import { compositeOver } from '#theme/derive/composite_over.ts';
import { deltaEOk } from '#theme/derive/delta_e_ok.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';

/**
 * How far apart two colours look when laid over an opaque backdrop
 * (deltaE_ok): a translucent tint is judged as it is seen.
 */
export function measureSeenDistance(
	first: Readonly<OklabColor>,
	second: Readonly<OklabColor>,
	backdrop: Readonly<OklabColor>
): number {
	return deltaEOk(
		compositeOver(first, backdrop),
		compositeOver(second, backdrop)
	);
}
