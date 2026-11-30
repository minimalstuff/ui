const START_OF_ANIMATION_MS = 0;

function isEndless(animation: Animation): boolean {
	return animation.effect?.getComputedTiming().endTime === Infinity;
}

function settleAnimation(animation: Animation): void {
	if (isEndless(animation)) {
		animation.pause();
		animation.currentTime = START_OF_ANIMATION_MS;
		return;
	}
	animation.finish();
}

/**
 * Brings every running transition and animation to a deterministic state:
 * finite ones jump to their end, endless ones are paused on their first frame.
 * A style recalculation first, so transitions started by a pending style
 * change exist before they are settled.
 */
export function settleAnimations(): void {
	getComputedStyle(document.body).getPropertyValue('color');
	document.getAnimations().forEach(settleAnimation);
}
