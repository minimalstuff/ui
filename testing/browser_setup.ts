import 'virtual:ms-library-stylesheet';
import 'virtual:ms-consumer-stylesheet';
import '#storybook/dark_canvas.css';
import '#storybook/browser_commands.ts';
import '@testing-library/jest-dom/vitest';

import { configure } from '@testing-library/react';
import { beforeEach } from 'vitest';
import { commands } from 'vitest/browser';

import { clearModalStack } from '#components/modal/modal_stack';
import { useGlobalHotkeysStore } from '#stores/global_hotkeys_store/global_hotkeys_store';
import { useThemeStore } from '#stores/theme_store/theme_store';
import { useToastStore } from '#stores/toast_store/toast_store';
import { DISABLE_MOTION_STYLE_ID } from '#storybook/style_snapshot/disable_motion_style_id.ts';

/** Default 1000 ms is too short for floating-ui positioning and focus hand-offs when several browsers share a loaded CPU. */
const ASYNC_UTIL_TIMEOUT_MS = 3000;

const DISABLE_TRANSITIONS_AND_ANIMATIONS_CSS = `
*, *::before, *::after {
	transition: none !important;
	animation: none !important;
}
`;

configure({ asyncUtilTimeout: ASYNC_UTIL_TIMEOUT_MS });

const motionOverride = document.createElement('style');
motionOverride.id = DISABLE_MOTION_STYLE_ID;
motionOverride.textContent = DISABLE_TRANSITIONS_AND_ANIMATIONS_CSS;
document.head.appendChild(motionOverride);

beforeEach(async () => {
	clearModalStack();
	useGlobalHotkeysStore.setState({ globalHotkeysEnabled: true });
	useToastStore.getState().resetToasts();
	useThemeStore.getState().setTheme('system');
	(document.activeElement as HTMLElement | null)?.blur();
	await commands.movePointerOutOfStory();
});
