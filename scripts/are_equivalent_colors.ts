type Oklab = {
	readonly lightness: number;
	readonly a: number;
	readonly b: number;
	readonly alpha: number;
};

/** Far below what an eye can tell (about 0.02); the largest rounding gap between two serializations of one colour measured on the style snapshots is 0.00005. */
const MAXIMUM_OKLAB_DISTANCE = 0.001;
const MAXIMUM_ALPHA_DISTANCE = 0.005;
const COLOR_FUNCTION = /^(rgba?|oklab|oklch)\(\s*([^)]*?)\s*\)$/;
const SEPARATOR = /\s*[\s,/]\s*/;
const DEGREES_TO_RADIANS = Math.PI / 180;
const RGB_MAXIMUM = 255;

function toLinear(channel: number): number {
	const unit = channel / RGB_MAXIMUM;
	return unit <= 0.04045 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
}

function fromRgb(
	red: number,
	green: number,
	blue: number,
	alpha: number
): Oklab {
	const [r, g, b] = [toLinear(red), toLinear(green), toLinear(blue)];
	const long = Math.cbrt(
		0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
	);
	const medium = Math.cbrt(
		0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
	);
	const short = Math.cbrt(
		0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
	);
	return {
		lightness:
			0.2104542553 * long + 0.793617785 * medium - 0.0040720468 * short,
		a: 1.9779984951 * long - 2.428592205 * medium + 0.4505937099 * short,
		b: 0.0259040371 * long + 0.7827717662 * medium - 0.808675766 * short,
		alpha,
	};
}

function parseColor(value: string): Oklab | undefined {
	const match = COLOR_FUNCTION.exec(value.trim());
	if (!match) return undefined;
	const numbers = match[2]
		.split(SEPARATOR)
		.map((component) => (component === 'none' ? 0 : Number(component)));
	if (numbers.some(Number.isNaN)) return undefined;
	const [first, second, third, alpha = 1] = numbers;
	if (match[1] === 'oklab')
		return { lightness: first, a: second, b: third, alpha };
	if (match[1] === 'oklch') {
		const hue = third * DEGREES_TO_RADIANS;
		return {
			lightness: first,
			a: second * Math.cos(hue),
			b: second * Math.sin(hue),
			alpha,
		};
	}
	return fromRgb(first, second, third, alpha);
}

/**
 * Whether two computed colour values are the same colour written
 * differently (`rgb(255, 255, 255)` and `oklab(0.999994 0 0)`), so a change
 * of how a colour is produced is not reported as a change of colour.
 */
export function areEquivalentColors(first: string, second: string): boolean {
	const left = parseColor(first);
	const right = parseColor(second);
	if (!left || !right) return false;
	const distance = Math.hypot(
		left.lightness - right.lightness,
		left.a - right.a,
		left.b - right.b
	);
	return (
		distance <= MAXIMUM_OKLAB_DISTANCE &&
		Math.abs(left.alpha - right.alpha) <= MAXIMUM_ALPHA_DISTANCE
	);
}

const COLOR_FUNCTION_ANYWHERE = /(?:rgba?|oklab|oklch)\([^)]*\)/g;

/**
 * Like `areEquivalentColors`, for a value that holds colours among other
 * words (a `box-shadow` list): the text around the colours must be identical
 * and each colour must match the one at the same position.
 */
export function areEquivalentStyleValues(
	first: string,
	second: string
): boolean {
	if (areEquivalentColors(first, second)) return true;
	const firstColors = first.match(COLOR_FUNCTION_ANYWHERE) ?? [];
	const secondColors = second.match(COLOR_FUNCTION_ANYWHERE) ?? [];
	if (firstColors.length === 0 || firstColors.length !== secondColors.length) {
		return false;
	}
	if (
		first.replace(COLOR_FUNCTION_ANYWHERE, '#') !==
		second.replace(COLOR_FUNCTION_ANYWHERE, '#')
	) {
		return false;
	}
	return firstColors.every(
		(color, index) =>
			color === secondColors[index] ||
			areEquivalentColors(color, secondColors[index])
	);
}
