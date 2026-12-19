import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { ThemeGenerator } from '#storybook/theme_generator/theme_generator';
import { buildThemeReference } from '#theme/reference/build_theme_reference.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

const CONTRAST_PAUSE = 1_000;
const UNREADABLE_INK = ':root { --ms-light-color-ink: #e5e5e5; }';

function renderGenerator() {
	render(
		<ThemeGenerator
			reference={buildThemeReference(TOKEN_MANIFEST, {})}
			deriveSheet=""
			exampleThemes={{ warm: ':root { --ms-radius-control: 1rem; }' }}
		/>
	);
}

function readAnnouncement() {
	return screen.getByTestId('theme-gen-announcement').textContent;
}

function clickButton(name: string) {
	fireEvent.click(screen.getByRole('button', { name, hidden: true }));
}

function wait(duration: number) {
	act(() => {
		vi.advanceTimersByTime(duration);
	});
}

function applyPreset(name: string) {
	fireEvent.change(screen.getByLabelText('Preset'), {
		target: { value: name },
	});
	wait(0);
}

function importStylesheet(stylesheet: string) {
	clickButton('Import CSS');
	fireEvent.change(screen.getByLabelText('Stylesheet to import'), {
		target: { value: stylesheet },
	});
	clickButton('Apply theme');
	wait(0);
}

describe('ThemeGenerator', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	test('should announce each action that changes the whole theme', () => {
		renderGenerator();
		const announcements: (string | null)[] = [];

		applyPreset('Warm and round');
		announcements.push(readAnnouncement());
		for (const name of ['Undo', 'Redo', 'Reset']) {
			clickButton(name);
			wait(0);
			announcements.push(readAnnouncement());
		}
		importStylesheet(':root { --ms-radius-control: 0; }');
		announcements.push(readAnnouncement());

		expect(announcements).toEqual([
			'Preset Warm and round applied.',
			'Undone.',
			'Redone.',
			'Theme reset to stock.',
			'Imported theme applied.',
		]);
	});

	test('should announce the contrast state after a pause once it changes', () => {
		renderGenerator();

		importStylesheet(UNREADABLE_INK);
		const beforePause = readAnnouncement();
		wait(CONTRAST_PAUSE);
		wait(1);

		expect(beforePause).toBe('Imported theme applied.');
		expect(readAnnouncement()).toMatch(/^\d+ contrast issues?\.$/);
	});

	test('should not announce a passing contrast when it cannot be measured', () => {
		renderGenerator();

		importStylesheet(':root { --ms-light-color-primary: rebeccapurple; }');
		wait(CONTRAST_PAUSE);
		wait(1);

		expect(readAnnouncement()).toBe('Contrast not checked.');
		expect(
			screen.getByRole('button', { name: 'Contrast not checked' })
		).toBeInTheDocument();
	});

	test('should move focus past the previews from the skip link', () => {
		renderGenerator();

		fireEvent.click(screen.getByRole('link', { name: 'Skip the previews' }));

		expect(document.activeElement).toHaveTextContent('End of previews');
	});
});
