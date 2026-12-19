import { createGenerator, type UnoGenerator } from 'unocss';
import { beforeAll, expect, test } from 'vitest';

import libraryConfig from '#library-config';

const FOREIGN_VARIABLE_PATTERN = /--(?!ms-|un-)[A-Za-z][\w-]*/;

let generator: UnoGenerator;

beforeAll(async () => {
	generator = await createGenerator(libraryConfig);
});

async function generateCss(classNames: string, withPreflights = false) {
	const { css, matched } = await generator.generate(classNames, {
		preflights: withPreflights,
	});
	return { css, matched };
}

test('should read a colour token directly, without an opacity mix or an oklab duplicate', async () => {
	const { css } = await generateCss('ms-bg-primary hover:ms-bg-primary-hover');

	expect(css).toContain('background-color:var(--ms-color-primary)');
	expect(css).toContain('background-color:var(--ms-color-primary-hover)');
	expect(css).not.toContain('color-mix');
	expect(css).not.toContain('@supports (color: color-mix');
	expect(css).not.toContain('-opacity');
});

test('should generate no utility for a palette colour', async () => {
	const { matched } = await generateCss(
		'ms-bg-blue-500 ms-text-gray-900 ms-bg-black'
	);

	expect([...matched]).toEqual([]);
});

test('should not generate a class without the ms- prefix', async () => {
	const { matched } = await generateCss('p-2 rounded-md flex');

	expect([...matched]).toEqual([]);
});

test('should read the contract names for spacing, radius and typography', async () => {
	const { css } = await generateCss(
		'ms-p-2 ms-rounded-md ms-text-sm ms-font-medium'
	);

	expect(css).toContain('padding:calc(var(--ms-spacing) * 2)');
	expect(css).toContain('border-radius:var(--ms-radius-md)');
	expect(css).toContain('font-size:var(--ms-font-size-sm)');
	expect(css).toContain('font-weight:var(--ms-font-weight-medium)');
});

test('should read a radius family token through the rounded utilities and their corners', async () => {
	const { css } = await generateCss(
		'ms-rounded-control ms-rounded-l-edge ms-rounded-t-dialog'
	);

	expect(css).toContain('border-radius:var(--ms-radius-control)');
	expect(css).toContain('border-top-left-radius:var(--ms-radius-edge)');
	expect(css).toContain('border-top-right-radius:var(--ms-radius-dialog)');
});

test('should read the border and focus width tokens instead of presetWind4 lengths', async () => {
	const { css } = await generateCss(
		'ms-border ms-border-b-thick ms-ring-focus-width ms-outline-focus-width focus-visible:ms-outline-offset-focus-width-inward'
	);

	expect(css).toContain('border-width:var(--ms-border-width)');
	expect(css).toContain('border-bottom-width:var(--ms-border-width-thick)');
	expect(css).toContain(
		'calc(var(--ms-focus-width) + var(--un-ring-offset-width))'
	);
	expect(css).toContain('outline-width:var(--ms-focus-width)');
	expect(css).toContain('calc(var(--ms-focus-offset-width) * -1)');
});

test('should keep the forced-colors outline of ms-outline-hidden on the focus tokens', async () => {
	const { css } = await generateCss('ms-outline-hidden');

	expect(css).toContain('@media (forced-colors: active)');
	expect(css).toContain('outline-offset:var(--ms-focus-offset-width)');
	expect(css).not.toContain('2px');
});

test('should compose a shadow token with the ring variables, so a ring and a shadow share an element', async () => {
	const { css } = await generateCss(
		'ms-shadow-floating ms-shadow-none ms-ring-focus-width'
	);

	expect(css).toContain('--un-shadow:var(--ms-shadow-floating)');
	expect(css).toContain('--un-shadow:0 0 #0000');
	expect(
		css.match(/var\(--un-ring-shadow\), var\(--un-shadow\)/g)
	).toHaveLength(3);
});

test('should read the heading tokens through the heading utilities', async () => {
	const { css } = await generateCss(
		'ms-font-heading ms-text-heading ms-tracking-heading'
	);

	expect(css).toContain('font-family:var(--ms-heading-font-family)');
	expect(css).toContain('font-weight:var(--ms-heading-font-weight)');
	expect(css).toContain('font-size:var(--ms-heading-font-size)');
	expect(css).toContain('line-height:var(--ms-heading-line-height)');
	expect(css).toContain('letter-spacing:var(--ms-heading-letter-spacing)');
});

test('should read the effect tokens through the effect utilities', async () => {
	const { css } = await generateCss(
		'ms-backdrop-overlay ms-backdrop-floating disabled:ms-opacity-disabled'
	);

	expect(css).toContain('backdrop-filter:var(--ms-backdrop-filter)');
	expect(css).toContain('backdrop-filter:var(--ms-floating-backdrop-filter)');
	expect(css).toContain('opacity:var(--ms-disabled-opacity)');
});

test('should scale a pressed button by the press token', async () => {
	const { css } = await generateCss('ms-button-press');

	expect(css).toContain('--ms-press-scale');
});

test('should write the offsets of the shortcuts in spacing steps, so the density scales them', async () => {
	const { css } = await generateCss(
		'ms-modal-backdrop-padding ms-modal-height-fixed ms-modal-max-height ms-toaster-top'
	);

	expect(css).toContain(
		'calc(calc(var(--ms-spacing) * 12) + env(safe-area-inset-top))'
	);
	expect(css).toContain('calc(var(--ms-spacing) * 16)');
	expect(css.replaceAll(/@media[^{]*/g, '')).not.toMatch(/\d(?:rem|px)/);
});

test('should emit no variable outside --ms-* and --un-* for the utilities the library uses', async () => {
	const { css } = await generateCss(
		'ms-p-2 ms-bg-primary ms-rounded-lg ms-text-xs ms-transition-colors ms-ring-focus-width ms-shadow-floating ms-max-w-md ms-leading-relaxed ms-tracking-tight ms-ease-out',
		true
	);

	expect(css).not.toMatch(FOREIGN_VARIABLE_PATTERN);
});

test('should name the animation ms-spin and leave presetWind4 animations out', async () => {
	const { css, matched } = await generateCss(
		'ms-animate-ms-spin ms-animate-spin'
	);

	expect(css).toContain('@keyframes ms-spin');
	expect(css).toContain('animation:ms-spin 1s linear infinite');
	expect([...matched]).toEqual(['ms-animate-ms-spin']);
});

test('should declare the tokens and point the reset at the reset tokens', async () => {
	const { css } = await generateCss('ms-p-2', true);

	expect(css).toContain(':where(:root){');
	expect(css).toContain(':where(.dark){');
	expect(css).toContain('--ms-reset-font-family');
	expect(css).not.toContain('--default-font-family');
});

test('should set color-scheme from the scheme token with ms-scheme', async () => {
	const { css } = await generateCss('ms-scheme');

	expect(css).toContain('color-scheme:var(--ms-color-scheme)');
});

test('should honour group markers through group-[...] with the ms-group marker', async () => {
	const { css } = await generateCss('group-[:hover]:ms-p-2');

	expect(css).toContain('.ms-group:hover');
});

test('should draw an icon as a mask of its token on a 1em box in the icons layer', async () => {
	const { css } = await generateCss('ms-icon-close');

	expect(css).toContain('/* layer: icons */');
	expect(css).toContain('mask-image:var(--ms-icon-close)');
	expect(css).toContain('background-color:currentColor');
	expect(css).toContain('width:1em;height:1em');
});

test('should generate no icon for a key the table does not hold', async () => {
	const { matched } = await generateCss('ms-icon-unknown ms-i-mdi-close');

	expect([...matched]).toEqual([]);
});

test('should read the duration steps from their tokens', async () => {
	const { css } = await generateCss(
		'ms-duration-instant ms-duration-fast ms-duration-normal ms-duration-slow'
	);

	for (const step of ['instant', 'fast', 'normal', 'slow']) {
		expect(css).toContain(`transition-duration:var(--ms-duration-${step})`);
	}
});

test('should read the enter scale and the enter offsets from their tokens', async () => {
	const { css } = await generateCss(
		'ms-scale-enter ms-enter-offset-y ms-enter-offset-y-reverse ms-enter-offset-x ms-enter-offset-x-reverse'
	);

	expect(css).toContain('scale:var(--ms-enter-scale)');
	expect(css).toContain('translate:0 var(--ms-enter-offset)');
	expect(css).toContain('translate:0 calc(var(--ms-enter-offset) * -1)');
	expect(css).toContain('translate:var(--ms-enter-offset) 0');
	expect(css).toContain('translate:calc(var(--ms-enter-offset) * -1) 0');
});

test('should keep a wide segmented label visible in forced colors, where an icon of the app can be erased', async () => {
	const { css } = await generateCss('ms-segmented-control-wide-label');

	expect(css).toContain('@media(forced-colors:none)');
});

test('should paint an icon with the system text colour in forced colors, where its background would be erased', async () => {
	const { css } = await generateCss('ms-icon-check');

	expect(css).toContain('@media (forced-colors: active)');
	expect(css).toContain('forced-color-adjust:none');
	expect(css).toContain('background-color:CanvasText');
});

test('should watch the theme modules so a running dev server rebuilds the stylesheet', () => {
	expect(libraryConfig.configDeps).toEqual(
		expect.arrayContaining([
			'theme/library_shortcuts.ts',
			'theme/icon_definitions.ts',
			'theme/derive/derivation_recipes.ts',
		])
	);
});
