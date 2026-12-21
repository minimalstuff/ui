/// <reference types="vitest/config" />
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import UnoCSS from 'unocss/vite';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

import { browserDiagPlugin } from './scripts/browser_diag_plugin.ts';
import { buildBrowserLaunchOptions } from './scripts/build_browser_launch_options.ts';
import { clearStoryPseudoStates } from './scripts/clear_story_pseudo_states.ts';
import { consumerStylesheetPlugin } from './scripts/consumer_stylesheet_plugin.ts';
import { deriveExpectedColors } from './scripts/derive_expected_colors.ts';
import { emulateStoryMedia } from './scripts/emulate_story_media.ts';
import { forceStoryPseudoState } from './scripts/force_story_pseudo_state.ts';
import { libraryStylesheetPlugin } from './scripts/library_stylesheet_plugin.ts';
import { movePointerOutOfStory } from './scripts/move_pointer_out_of_story.ts';
import { readDeriveFixture } from './scripts/read_derive_fixture.ts';
import { readLibraryDeclarations } from './scripts/read_library_declarations.ts';
import { readProbeTheme } from './scripts/read_probe_theme.ts';
import { restartRuleUsageTracking } from './scripts/restart_rule_usage_tracking.ts';
import { startRuleUsageTracking } from './scripts/start_rule_usage_tracking.ts';
import { takeRuleUsage } from './scripts/take_rule_usage.ts';
import { themeSheetsPlugin } from './scripts/theme_sheets_plugin.ts';
import { writeStyleCheckReport } from './scripts/write_style_check_report.ts';
import { writeStyleSnapshot } from './scripts/write_style_snapshot.ts';

const dirname = import.meta.dirname;

const CONSUMER_UNO_CONFIG_PATH = path.resolve(
	dirname,
	'.storybook/consumer_uno.config.ts'
);

const isLibBuild = process.env.VITE_BUILD_LIB === '1';

const packageManifest = JSON.parse(
	readFileSync(path.resolve(dirname, 'package.json'), 'utf8')
) as {
	dependencies?: Record<string, string>;
	peerDependencies?: Record<string, string>;
};

const EXTERNAL_PACKAGE_NAMES = [
	...Object.keys(packageManifest.dependencies ?? {}),
	...Object.keys(packageManifest.peerDependencies ?? {}),
];

function isExternalModule(moduleId: string) {
	return EXTERNAL_PACKAGE_NAMES.some(
		(packageName) =>
			moduleId === packageName || moduleId.startsWith(`${packageName}/`)
	);
}

/** Stories share a few cores with other browsers; the first story of a file also pays the module loading cost. */
const STORYBOOK_TEST_TIMEOUT_MS = 30_000;

/** A state story looks at the page in many conditions, one after the other. */
const STYLE_CHECK_TEST_TIMEOUT_MS = 300_000;

const STORYBOOK_BROWSER_LAUNCH_OPTIONS = {
	args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
};

/** Opt-in: see the README section on browser tests that fail to load. */
const browserDiagDirectory = process.env.MS_BROWSER_DIAG
	? path.resolve(process.env.MS_BROWSER_DIAG)
	: undefined;

function chromiumLaunchOptions(logName: string) {
	return buildBrowserLaunchOptions(
		STORYBOOK_BROWSER_LAUNCH_OPTIONS,
		browserDiagDirectory,
		logName
	);
}

const isStyleSnapshotRun = process.env.MS_STYLE_SNAPSHOT === '1';

type StyleSnapshotInstance = {
	name: string;
	colorScheme: 'light' | 'dark';
	reducedMotion: 'reduce' | 'no-preference';
};

const STYLE_SNAPSHOT_INSTANCES: readonly StyleSnapshotInstance[] = [
	{ name: 'light', colorScheme: 'light', reducedMotion: 'no-preference' },
	{ name: 'dark', colorScheme: 'dark', reducedMotion: 'no-preference' },
	{
		name: 'light-reduced-motion',
		colorScheme: 'light',
		reducedMotion: 'reduce',
	},
];

const styleSnapshotProject = {
	extends: true,
	plugins: [
		storybookTest({
			configDir: path.join(dirname, '.storybook'),
		}),
	],
	test: {
		name: 'style-snapshot',
		retry: 0,
		testTimeout: STORYBOOK_TEST_TIMEOUT_MS,
		setupFiles: [
			path.join(dirname, '.storybook/vitest.setup.ts'),
			path.join(dirname, '.storybook/style_snapshot/style_snapshot_setup.ts'),
		],
		browser: {
			enabled: true,
			headless: true,
			commands: {
				movePointerOutOfStory,
				forceStoryPseudoState,
				clearStoryPseudoStates,
				emulateStoryMedia,
				writeStyleSnapshot,
			},
			instances: STYLE_SNAPSHOT_INSTANCES.map((instance) => ({
				browser: 'chromium' as const,
				name: instance.name,
				provider: playwright({
					launchOptions: chromiumLaunchOptions(
						`style-snapshot-${instance.name}`
					),
					contextOptions: {
						colorScheme: instance.colorScheme,
						reducedMotion: instance.reducedMotion,
					},
				}),
			})),
		},
	},
};

const isStyleCheckRun = process.env.MS_STYLE_CHECK === '1';

const STYLE_CHECK_INSTANCES = [
	{ name: 'light', colorScheme: 'light' },
	{ name: 'dark', colorScheme: 'dark' },
] as const;

const styleCheckProject = {
	extends: true,
	plugins: [
		storybookTest({
			configDir: path.join(dirname, '.storybook'),
		}),
	],
	test: {
		name: 'style-check',
		retry: 0,
		testTimeout: STYLE_CHECK_TEST_TIMEOUT_MS,
		hookTimeout: STYLE_CHECK_TEST_TIMEOUT_MS,
		setupFiles: [
			path.join(dirname, '.storybook/vitest.setup.ts'),
			path.join(dirname, '.storybook/style_check/style_check_setup.ts'),
		],
		browser: {
			enabled: true,
			headless: true,
			commands: {
				movePointerOutOfStory,
				forceStoryPseudoState,
				clearStoryPseudoStates,
				readProbeTheme,
				readLibraryDeclarations,
				startRuleUsageTracking,
				restartRuleUsageTracking,
				takeRuleUsage,
				emulateStoryMedia,
				writeStyleCheckReport,
			},
			instances: STYLE_CHECK_INSTANCES.map((instance) => ({
				browser: 'chromium' as const,
				name: instance.name,
				provider: playwright({
					launchOptions: chromiumLaunchOptions(`style-check-${instance.name}`),
					contextOptions: {
						colorScheme: instance.colorScheme,
						reducedMotion: 'reduce',
					},
				}),
			})),
		},
	},
};

const BROWSER_TEST_INCLUDE = [
	'src/**/*.browser.test.tsx',
	'testing/**/*.browser.test.tsx',
];

/** Dependencies a browser test pulls in only through its setup, so that Vite bundles them before the first run instead of reloading the test page. */
const BROWSER_TEST_OPTIMIZED_DEPENDENCIES = [
	'axe-core',
	'@testing-library/react',
	'@testing-library/user-event',
];

const BROWSER_TEST_SETUP = path.join(dirname, 'testing/browser_setup.ts');
const BROWSER_TEST_AXE_SETUP = path.join(dirname, 'testing/axe_setup.ts');

const BROWSER_TEST_INSTANCES = [
	{ name: 'light', colorScheme: 'light', reducedMotion: 'reduce' },
	{ name: 'dark', colorScheme: 'dark', reducedMotion: 'reduce' },
] as const;

/** The `*.browser.test.tsx` corpus: tests that render with React Testing Library in a real browser, without Storybook. */
const browserTestsProject = {
	extends: true,
	optimizeDeps: { include: BROWSER_TEST_OPTIMIZED_DEPENDENCIES },
	test: {
		name: 'browser',
		retry: 0,
		globals: true,
		include: BROWSER_TEST_INCLUDE,
		testTimeout: STORYBOOK_TEST_TIMEOUT_MS,
		setupFiles: [BROWSER_TEST_SETUP, BROWSER_TEST_AXE_SETUP],
		browser: {
			enabled: true,
			headless: true,
			commands: {
				movePointerOutOfStory,
				forceStoryPseudoState,
				clearStoryPseudoStates,
				emulateStoryMedia,
			},
			instances: BROWSER_TEST_INSTANCES.map((instance) => ({
				browser: 'chromium' as const,
				name: `browser (${instance.name})`,
				provider: playwright({
					launchOptions: chromiumLaunchOptions(`browser-${instance.name}`),
					contextOptions: {
						colorScheme: instance.colorScheme,
						reducedMotion: instance.reducedMotion,
					},
				}),
			})),
		},
	},
};

/** The browser tests looked at by the style snapshot, the way the stories are. */
const styleSnapshotTestsProject = {
	extends: true,
	optimizeDeps: { include: BROWSER_TEST_OPTIMIZED_DEPENDENCIES },
	test: {
		name: 'style-snapshot-tests',
		retry: 0,
		globals: true,
		include: BROWSER_TEST_INCLUDE,
		testTimeout: STORYBOOK_TEST_TIMEOUT_MS,
		setupFiles: [
			BROWSER_TEST_SETUP,
			path.join(dirname, '.storybook/style_snapshot/style_snapshot_setup.ts'),
		],
		browser: {
			enabled: true,
			headless: true,
			commands: {
				...styleSnapshotProject.test.browser.commands,
				emulateStoryMedia,
			},
			instances: STYLE_SNAPSHOT_INSTANCES.map((instance) => ({
				browser: 'chromium' as const,
				name: `tests (${instance.name})`,
				provider: playwright({
					launchOptions: chromiumLaunchOptions(
						`style-snapshot-tests-${instance.name}`
					),
					contextOptions: {
						colorScheme: instance.colorScheme,
						reducedMotion: instance.reducedMotion,
					},
				}),
			})),
		},
	},
};

/** The browser tests looked at by the style check, the way the stories are. */
const styleCheckTestsProject = {
	extends: true,
	optimizeDeps: { include: BROWSER_TEST_OPTIMIZED_DEPENDENCIES },
	test: {
		name: 'style-check-tests',
		retry: 0,
		globals: true,
		include: BROWSER_TEST_INCLUDE,
		testTimeout: STYLE_CHECK_TEST_TIMEOUT_MS,
		hookTimeout: STYLE_CHECK_TEST_TIMEOUT_MS,
		setupFiles: [
			BROWSER_TEST_SETUP,
			path.join(dirname, '.storybook/style_check/style_check_setup.ts'),
		],
		browser: {
			enabled: true,
			headless: true,
			commands: styleCheckProject.test.browser.commands,
			instances: STYLE_CHECK_INSTANCES.map((instance) => ({
				browser: 'chromium' as const,
				name: `tests (${instance.name})`,
				provider: playwright({
					launchOptions: chromiumLaunchOptions(
						`style-check-tests-${instance.name}`
					),
					contextOptions: {
						colorScheme: instance.colorScheme,
						reducedMotion: 'reduce',
					},
				}),
			})),
		},
	},
};

const isDeriveCheckRun = process.env.MS_DERIVE_CHECK === '1';

/** The built `derive.css` is looked at in a real browser, in Chromium and in WebKit, which is the only other engine the guard of the relative colour syntax is tested on. */
function createDeriveCheckProject(browser: 'chromium' | 'webkit') {
	return {
		extends: true,
		test: {
			name: `derive-${browser}`,
			retry: 0,
			testTimeout: STORYBOOK_TEST_TIMEOUT_MS,
			include: ['.storybook/derive/**/*.check.{ts,tsx}'],
			browser: {
				enabled: true,
				headless: true,
				commands: { readDeriveFixture, deriveExpectedColors },
				instances: [
					{
						browser,
						provider: playwright(
							browser === 'chromium'
								? { launchOptions: chromiumLaunchOptions('derive-chromium') }
								: {}
						),
					},
				],
			},
		},
	};
}

export default defineConfig({
	plugins: [
		...(browserDiagDirectory ? [browserDiagPlugin(browserDiagDirectory)] : []),
		libraryStylesheetPlugin(dirname),
		UnoCSS({ inspector: false }),
		...(isLibBuild
			? []
			: [
					themeSheetsPlugin(dirname),
					consumerStylesheetPlugin(),
					UnoCSS({
						configFile: CONSUMER_UNO_CONFIG_PATH,
						inspector: false,
					}),
				]),
		react(),
		...(isLibBuild
			? [
					dts({
						tsconfigPath: './tsconfig.app.json',
						bundleTypes: true,
						exclude: ['**/*.stories.tsx', '**/*.docs.tsx', '**/*.example.tsx'],
					}),
				]
			: []),
	],
	build: {
		copyPublicDir: isLibBuild ? false : true,
		lib: {
			entry: path.resolve(dirname, 'src/index.ts'),
			name: 'MinimalstuffUi',
			formats: ['es'],
			fileName: 'minimalstuff-ui',
		},
		rolldownOptions: {
			external: isExternalModule,
			output: {
				globals: {},
				preserveModules: true,
				preserveModulesRoot: 'src',
				entryFileNames: '[name].js',
			},
		},
		cssCodeSplit: false,
	},
	test: {
		projects: [
			{
				extends: true,
				plugins: [
					storybookTest({
						configDir: path.join(dirname, '.storybook'),
					}),
				],
				test: {
					name: 'storybook',
					retry: 0,
					testTimeout: STORYBOOK_TEST_TIMEOUT_MS,
					setupFiles: [path.join(dirname, '.storybook/vitest.setup.ts')],
					browser: {
						enabled: true,
						headless: true,
						commands: {
							movePointerOutOfStory,
							forceStoryPseudoState,
							clearStoryPseudoStates,
							emulateStoryMedia,
						},
						instances: [
							{
								browser: 'chromium',
								name: 'light',
								provider: playwright({
									launchOptions: chromiumLaunchOptions('storybook-light'),
									contextOptions: {
										colorScheme: 'light',
										reducedMotion: 'reduce',
									},
								}),
							},
							{
								browser: 'chromium',
								name: 'dark',
								provider: playwright({
									launchOptions: chromiumLaunchOptions('storybook-dark'),
									contextOptions: {
										colorScheme: 'dark',
										reducedMotion: 'reduce',
									},
								}),
							},
						],
					},
				},
			},
			browserTestsProject,
			...(isStyleSnapshotRun
				? [styleSnapshotProject, styleSnapshotTestsProject]
				: []),
			...(isStyleCheckRun ? [styleCheckProject, styleCheckTestsProject] : []),
			...(isDeriveCheckRun
				? [
						createDeriveCheckProject('chromium'),
						createDeriveCheckProject('webkit'),
					]
				: []),
		],
	},
});
