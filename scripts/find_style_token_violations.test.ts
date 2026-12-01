import { expect, test } from 'vitest';

import { collectStylesheetFacts } from '#scripts/collect_stylesheet_facts';
import {
	findStyleTokenViolations,
	type StyleTokenContext,
	type StyleTokenViolation,
} from '#scripts/find_style_token_violations';

function buildContext(
	overrides: Partial<StyleTokenContext> = {}
): StyleTokenContext {
	return {
		manifestNames: new Set(['--ms-spacing', '--ms-color-primary']),
		hookNames: new Set(),
		isGeneratedByDefaultWind4: async () => false,
		...overrides,
	};
}

async function check(
	css: string,
	context: StyleTokenContext = buildContext()
): Promise<StyleTokenViolation[]> {
	return findStyleTokenViolations(collectStylesheetFacts(css), context);
}

test('should accept a stylesheet that only reads tokens', async () => {
	const css = `
:where(:root){--ms-light-color-primary:#fff;--ms-color-primary:var(--ms-light-color-primary);--ms-spacing:.25rem}
.ms-p-2{padding:calc(var(--ms-spacing) * 2)}
.hover\\:ms-bg-primary:hover{background-color:var(--ms-color-primary)}
`;

	expect(await check(css)).toEqual([]);
});

test('should report a variable outside --ms-* and --un-*, declared or read', async () => {
	const css = `.ms-p-2{--spacing:1px;padding:var(--spacing)}`;

	expect(
		(await check(css)).filter(
			(violation) => violation.rule === 'foreign-variable'
		)
	).toEqual([
		{ rule: 'foreign-variable', subject: '--spacing' },
		{ rule: 'foreign-variable', subject: '--spacing' },
	]);
});

test('should report a read of an --un-* variable that has no @property', async () => {
	const css = `.ms-t{transition-duration:var(--un-duration, var(--ms-spacing))}`;

	expect(await check(css)).toEqual([
		{ rule: 'unregistered-un-read', subject: '--un-duration' },
	]);
});

test('should accept an --un-* read that the same rule declares or that is registered', async () => {
	const css = `
@property --un-ease{syntax:"*";inherits:false}
.ms-a{--un-ease:var(--ms-ease-out);transition-timing-function:var(--un-ease)}
.ms-b{transition-timing-function:var(--un-ease, var(--ms-spacing))}
`;

	expect(
		(await check(css)).filter(
			(violation) => violation.rule === 'unregistered-un-read'
		)
	).toEqual([]);
});

test('should report a --ms-* read the manifest does not list', async () => {
	expect(await check('.ms-p-2{padding:var(--ms-unlisted)}')).toEqual([
		{ rule: 'unknown-token-read', subject: '--ms-unlisted' },
	]);
});

test('should report a mode source read outside the token preflight', async () => {
	const css = `.ms-bg{background-color:var(--ms-dark-color-primary)}`;

	expect(await check(css)).toEqual([
		{
			rule: 'source-read-outside-preflight',
			subject: '.ms-bg reads --ms-dark-color-primary',
		},
	]);
});

test('should report a class or keyframes name without the ms- prefix', async () => {
	const css = `@keyframes spin{from{opacity:0}}\n.flex{display:flex}`;

	expect(await check(css)).toEqual([
		{ rule: 'unprefixed-class', subject: 'flex' },
		{ rule: 'unprefixed-keyframes', subject: 'spin' },
	]);
});

test('should accept the group and dark whitelisted classes', async () => {
	const css = `:where(.dark){--ms-color-scheme:dark}\n.group[aria-current=page] .ms-x{display:flex}`;

	expect(
		(await check(css)).filter(
			(violation) => violation.rule === 'unprefixed-class'
		)
	).toEqual([]);
});

test('should report a library class that a default presetWind4 also generates', async () => {
	const context = buildContext({
		isGeneratedByDefaultWind4: async (className) => className === 'ms-px',
	});

	expect(await check('.ms-px{display:block}', context)).toEqual([
		{ rule: 'default-wind4-collision', subject: 'ms-px' },
	]);
});

test('should not count an arbitrary property class as a collision', async () => {
	const context = buildContext({
		isGeneratedByDefaultWind4: async () => true,
	});

	expect(
		await check(
			'.ms-\\[scrollbar-width\\:thin\\]{scrollbar-width:thin}',
			context
		)
	).toEqual([]);
});

test('should report a property that is not classified', async () => {
	expect(await check('.ms-x{made-up-property:1}')).toEqual([
		{ rule: 'unclassified-property', subject: 'made-up-property' },
	]);
});

test('should report a literal style value, and accept the same constant as a hook fallback', async () => {
	const context = buildContext({
		manifestNames: new Set(['--ms-spacing', '--ms-kbd-text-transform']),
	});
	const css = `.ms-a{color:#123456}\n.ms-b{text-transform:uppercase}\n.ms-c{text-transform:var(--ms-kbd-text-transform,uppercase)}`;

	expect(await check(css, context)).toEqual([
		{ rule: 'style-literal', subject: '.ms-a { color: #123456 } (color)' },
		{
			rule: 'style-literal',
			subject: '.ms-b { text-transform: uppercase } (typography)',
		},
	]);
});

test('should report a hook that no rule reads', async () => {
	const context = buildContext({
		manifestNames: new Set(['--ms-spacing', '--ms-card-bg']),
		hookNames: new Set(['--ms-card-bg']),
	});

	expect(await check('.ms-p-2{padding:var(--ms-spacing)}', context)).toEqual([
		{ rule: 'unread-hook', subject: '--ms-card-bg' },
	]);
});

test('should accept a hook read with a fallback', async () => {
	const context = buildContext({
		manifestNames: new Set(['--ms-spacing', '--ms-card-bg']),
		hookNames: new Set(['--ms-card-bg']),
	});

	expect(
		await check(
			'.ms-card{background-color:var(--ms-card-bg,var(--ms-spacing))}',
			context
		)
	).toEqual([]);
});

test('should report a hook fallback that is a free style value', async () => {
	const css = `.ms-a{color:var(--ms-spacing,#123456)}\n.ms-b{opacity:var(--ms-toast-timer-opacity,.4)}\n.ms-c{opacity:var(--ms-spacing,.3)}\n.ms-d{padding:var(--ms-spacing,calc(var(--ms-spacing) * 2))}`;

	const violations = await check(css);

	expect(
		violations.filter(({ rule }) => rule === 'hook-fallback-literal')
	).toEqual([
		{
			rule: 'hook-fallback-literal',
			subject: '.ms-a { color: var(--ms-spacing, #123456) } (color)',
		},
		{
			rule: 'hook-fallback-literal',
			subject: '.ms-c { opacity: var(--ms-spacing, .3) } (effect)',
		},
	]);
});

test('should not check the fallback of a structural property', async () => {
	const css = `.ms-a{z-index:var(--ms-spacing,40)}`;

	expect(
		(await check(css)).filter(({ rule }) => rule === 'hook-fallback-literal')
	).toEqual([]);
});
