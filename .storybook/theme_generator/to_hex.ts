const FALLBACK_HEX = '#000000';
const HEX_RADIX = 16;

/** A CSS colour as `#rrggbb`, resolved by the browser (any syntax it understands, `oklch()` included). */
export function toHex(color: string): string {
	const context = document.createElement('canvas').getContext('2d');
	if (!context) return FALLBACK_HEX;
	context.fillStyle = FALLBACK_HEX;
	context.fillStyle = color;
	context.fillRect(0, 0, 1, 1);
	const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
	const channels = [red, green, blue].map((channel) =>
		channel.toString(HEX_RADIX).padStart(2, '0')
	);
	return `#${channels.join('')}`;
}
