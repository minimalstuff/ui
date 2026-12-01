import { describe, expect, test } from 'vitest';
import { commands } from 'vitest/browser';

import { createScope } from '#storybook/derive/create_scope.ts';
import { enterColorMode } from '#storybook/derive/enter_color_mode.ts';
import { findColorsOutOfTolerance } from '#storybook/derive/find_colors_out_of_tolerance.ts';
import { installStyleSheets } from '#storybook/derive/install_style_sheets.ts';
import { listGroupTokenNames } from '#storybook/derive/list_group_token_names.ts';
import { loadDeriveFixture } from '#storybook/derive/load_derive_fixture.ts';
import { parseComputedColor } from '#storybook/derive/parse_computed_color.ts';
import { readDerivedColors } from '#storybook/derive/read_derived_colors.ts';
import { readTokenColor } from '#storybook/derive/read_token_color.ts';
import { getModeSourceName, type ColorMode } from '#theme/token_names.ts';

type Placement = {
	readonly mode: ColorMode;
	readonly darkClassOn: 'html' | 'wrapper' | 'none';
};

const PLACEMENTS: readonly Placement[] = [
	{ mode: 'light', darkClassOn: 'none' },
	{ mode: 'dark', darkClassOn: 'html' },
	{ mode: 'dark', darkClassOn: 'wrapper' },
];
const SURFACE = '--ms-color-surface';
const PRIMARY = '--ms-color-primary';
const DANGER = '--ms-color-danger';
const DANGER_HOVER = '--ms-color-danger-hover';
const OUTER_PRIMARY = 'oklch(0.6 0.15 150)';
const INNER_PRIMARY = 'oklch(0.5 0.2 20)';
const LOCAL_DANGER = 'oklch(0.62 0.2 200)';
const HAND_SET_DANGER_HOVER = 'rgb(0, 255, 0)';

describe.each(PLACEMENTS)(
	'data-ms-theme, $mode mode with the dark class on $darkClassOn',
	({ mode, darkClassOn }) => {
		const readFixture = loadDeriveFixture();

		function installPage(derive: boolean): HTMLElement {
			const { styleSheet, deriveSheet } = readFixture();
			const handSet = `:root{${getModeSourceName(DANGER_HOVER, mode)}:${HAND_SET_DANGER_HOVER};}`;
			installStyleSheets(
				derive ? [styleSheet, deriveSheet, handSet] : [styleSheet, handSet]
			);
			if (darkClassOn === 'html') enterColorMode('dark');
			if (darkClassOn !== 'wrapper') return document.body;
			const wrapper = document.createElement('div');
			wrapper.className = 'dark';
			document.body.append(wrapper);
			return wrapper;
		}

		function listNamesOutside(groups: readonly string[]): readonly string[] {
			const inside = new Set(listGroupTokenNames(readFixture(), groups));
			return readFixture()
				.derivedTokens.map(({ name }) => name)
				.filter((name) => !inside.has(name));
		}

		function readColors(element: Element) {
			return readDerivedColors(element, readFixture());
		}

		test('should recompute the tokens of the group whose base the element redefines, and only those', async () => {
			const container = installPage(true);
			const scope = createScope(container, 'primary', {
				[PRIMARY]: OUTER_PRIMARY,
			});
			const expected = await commands.deriveExpectedColors({
				mode,
				bases: { [PRIMARY]: OUTER_PRIMARY },
			});
			const outside = readColors(container);

			const inside = readColors(scope);

			expect(
				findColorsOutOfTolerance(
					inside,
					expected,
					listGroupTokenNames(readFixture(), ['primary']),
					readTokenColor(container, SURFACE)
				)
			).toEqual([]);
			expect(inside[DANGER_HOVER]).toEqual(
				parseComputedColor(HAND_SET_DANGER_HOVER)
			);
			for (const name of listNamesOutside(['primary'])) {
				expect(inside[name]).toEqual(outside[name]);
			}
		});

		test('should recompute with the closest scope when scopes are nested', async () => {
			const container = installPage(true);
			const outer = createScope(container, 'primary', {
				[PRIMARY]: OUTER_PRIMARY,
			});
			const inner = createScope(outer, 'primary', { [PRIMARY]: INNER_PRIMARY });
			const inheriting = createScope(outer, 'primary', {});
			const [outerExpected, innerExpected] = await Promise.all(
				[OUTER_PRIMARY, INNER_PRIMARY].map((base) =>
					commands.deriveExpectedColors({ mode, bases: { [PRIMARY]: base } })
				)
			);
			const names = listGroupTokenNames(readFixture(), ['primary']);
			const backdrop = readTokenColor(container, SURFACE);

			expect(
				findColorsOutOfTolerance(
					readColors(inner),
					innerExpected,
					names,
					backdrop
				)
			).toEqual([]);
			expect(
				findColorsOutOfTolerance(
					readColors(inheriting),
					outerExpected,
					names,
					backdrop
				)
			).toEqual([]);
		});

		test('should recompute the tokens of every group of a list', async () => {
			const container = installPage(true);
			const scope = createScope(container, 'primary danger', {
				[PRIMARY]: OUTER_PRIMARY,
				[DANGER]: LOCAL_DANGER,
			});
			const expected = await commands.deriveExpectedColors({
				mode,
				bases: { [PRIMARY]: OUTER_PRIMARY, [DANGER]: LOCAL_DANGER },
			});
			const outside = readColors(container);

			const inside = readColors(scope);

			expect(
				findColorsOutOfTolerance(
					inside,
					expected,
					listGroupTokenNames(readFixture(), ['primary', 'danger']),
					readTokenColor(container, SURFACE)
				)
			).toEqual([]);
			for (const name of listNamesOutside(['primary', 'danger'])) {
				expect(inside[name]).toEqual(outside[name]);
			}
		});

		test('should leave the derived tokens frozen on an element when derive.css is not loaded', () => {
			const container = installPage(false);
			const scope = createScope(container, 'primary', {
				[PRIMARY]: OUTER_PRIMARY,
			});

			expect(readColors(scope)).toEqual(readColors(container));
			expect(readTokenColor(scope, PRIMARY)).not.toEqual(
				readTokenColor(container, PRIMARY)
			);
		});
	}
);
