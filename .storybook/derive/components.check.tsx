import { cleanup, render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, test } from 'vitest';
import { commands } from 'vitest/browser';

import { Alert } from '#components/alert/alert';
import { Button } from '#components/button/button';
import { createScope } from '#storybook/derive/create_scope.ts';
import { enterColorMode } from '#storybook/derive/enter_color_mode.ts';
import { installStyleSheets } from '#storybook/derive/install_style_sheets.ts';
import { loadDeriveFixture } from '#storybook/derive/load_derive_fixture.ts';
import { measureSeenDistance } from '#storybook/derive/measure_seen_distance.ts';
import { parseComputedColor } from '#storybook/derive/parse_computed_color.ts';
import { readTokenColor } from '#storybook/derive/read_token_color.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import type { ColorMode } from '#theme/token_names.ts';

const COLOR_MODES: readonly ColorMode[] = ['light', 'dark'];
const SCOPE_BASE = 'oklch(0.55 0.2 340)';
const MAXIMUM_DISTANCE = 0.02;

describe.each(COLOR_MODES)(
	'components inside data-ms-theme, %s mode',
	(mode) => {
		const readFixture = loadDeriveFixture();
		afterEach(cleanup);

		async function renderInScope(
			group: string,
			derive: boolean,
			node: ReactNode
		) {
			const { styleSheet, deriveSheet } = readFixture();
			installStyleSheets(derive ? [styleSheet, deriveSheet] : [styleSheet]);
			enterColorMode(mode);
			const baseName = `--ms-color-${group}`;
			const scope = createScope(document.body, group, {
				[baseName]: SCOPE_BASE,
			});
			render(node, { container: scope });
			const expected = await commands.deriveExpectedColors({
				mode,
				bases: { [baseName]: SCOPE_BASE },
			});
			return {
				scope,
				expected,
				backdrop: readTokenColor(document.body, '--ms-color-surface'),
			};
		}

		function readStyle(element: Element | null, property: string): OklabColor {
			if (element === null) throw new Error('The component did not render.');
			return parseComputedColor(
				getComputedStyle(element).getPropertyValue(property)
			);
		}

		test('should paint a subtle Button with the recomputed soft fill and ink', async () => {
			const { scope, expected, backdrop } = await renderInScope(
				'primary',
				true,
				<Button variant="subtle">Subtle</Button>
			);
			const button = scope.querySelector('button');

			expect(
				measureSeenDistance(
					readStyle(button, 'background-color'),
					expected['--ms-color-primary-soft'],
					backdrop
				)
			).toBeLessThan(MAXIMUM_DISTANCE);
			expect(
				measureSeenDistance(
					readStyle(button, 'color'),
					expected['--ms-color-primary-ink'],
					backdrop
				)
			).toBeLessThan(MAXIMUM_DISTANCE);
		});

		test('should paint an outline Button with the recomputed border and ink', async () => {
			const { scope, expected, backdrop } = await renderInScope(
				'primary',
				true,
				<Button variant="outline">Outline</Button>
			);
			const button = scope.querySelector('button');

			expect(
				measureSeenDistance(
					readStyle(button, 'border-top-color'),
					expected['--ms-color-primary-border'],
					backdrop
				)
			).toBeLessThan(MAXIMUM_DISTANCE);
			expect(
				measureSeenDistance(
					readStyle(button, 'color'),
					expected['--ms-color-primary-ink'],
					backdrop
				)
			).toBeLessThan(MAXIMUM_DISTANCE);
		});

		test('should paint a pressed solid Button with the recomputed active fill', async () => {
			const { scope, expected, backdrop } = await renderInScope(
				'primary',
				true,
				<Button pressed>Pressed</Button>
			);

			expect(
				measureSeenDistance(
					readStyle(scope.querySelector('button'), 'background-color'),
					expected['--ms-color-primary-active'],
					backdrop
				)
			).toBeLessThan(MAXIMUM_DISTANCE);
		});

		test('should paint an info Alert with the recomputed fill, border and ink', async () => {
			const { scope, expected, backdrop } = await renderInScope(
				'info',
				true,
				<Alert tone="info">Heads up</Alert>
			);
			const alert = scope.querySelector('[data-ms-slot="alert"]');

			expect(
				measureSeenDistance(
					readStyle(alert, 'background-color'),
					expected['--ms-color-info-soft'],
					backdrop
				)
			).toBeLessThan(MAXIMUM_DISTANCE);
			expect(
				measureSeenDistance(
					readStyle(alert, 'border-top-color'),
					expected['--ms-color-info-border'],
					backdrop
				)
			).toBeLessThan(MAXIMUM_DISTANCE);
			expect(
				measureSeenDistance(
					readStyle(alert, 'color'),
					expected['--ms-color-info-ink'],
					backdrop
				)
			).toBeLessThan(MAXIMUM_DISTANCE);
		});

		test('should keep the stock ink of a subtle Button without derive.css', async () => {
			const { scope, expected, backdrop } = await renderInScope(
				'primary',
				false,
				<Button variant="subtle">Subtle</Button>
			);

			expect(
				measureSeenDistance(
					readStyle(scope.querySelector('button'), 'color'),
					expected['--ms-color-primary-ink'],
					backdrop
				)
			).toBeGreaterThan(MAXIMUM_DISTANCE);
		});
	}
);
