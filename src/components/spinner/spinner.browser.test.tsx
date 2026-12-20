import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { commands } from 'vitest/browser';

import { Spinner } from '#components/spinner/spinner';
import { DISABLE_MOTION_STYLE_ID } from '#storybook/style_snapshot/disable_motion_style_id.ts';

type MotionPreference = 'reduce' | 'no-preference';

async function lookAtAnimationsWith(
	motionPreference: MotionPreference
): Promise<void> {
	await commands.emulateStoryMedia({
		reducedMotion: motionPreference,
		forcedColors: 'none',
	});
	document
		.getElementById(DISABLE_MOTION_STYLE_ID)
		?.setAttribute('media', 'not all');
}

function readRunningAnimationNames(): string[] {
	return document
		.getAnimations()
		.filter((animation) => animation instanceof CSSAnimation)
		.map((animation) => animation.animationName);
}

describe('Spinner', () => {
	afterEach(async () => {
		document.getElementById(DISABLE_MOTION_STYLE_ID)?.removeAttribute('media');
		await commands.emulateStoryMedia({
			reducedMotion: 'reduce',
			forcedColors: 'none',
		});
	});

	it('should announce the loading status when it has no label', async () => {
		render(<Spinner />);

		await waitFor(() =>
			expect(screen.getByRole('status')).toHaveTextContent('Loading')
		);
	});

	it('should spin the ring when motion is allowed', async () => {
		await lookAtAnimationsWith('no-preference');

		render(<Spinner shape="ring" />);

		await waitFor(() =>
			expect(readRunningAnimationNames()).toEqual(['ms-spin'])
		);
	});

	it('should pulse the ring in place under reduced motion', async () => {
		await lookAtAnimationsWith('reduce');

		render(<Spinner shape="ring" />);

		await waitFor(() =>
			expect(readRunningAnimationNames()).toEqual(['ms-pulse'])
		);
	});
});
