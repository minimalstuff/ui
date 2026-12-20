export type Channel = 'stable' | 'next';

/**
 * The home of a channel, seen from the current one: the stable site is at the
 * root of the published pages, the next one under `next/`.
 */
export function buildChannelUrl(
	target: Channel,
	current: Channel,
	base: string
): string {
	if (target === current) return base;
	return target === 'next' ? `${base}next/` : `${base}../`;
}
