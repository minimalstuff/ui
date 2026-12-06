const HELD_EXIT_SELECTORS_GLOBAL = '__msHeldExitSelectors';

function readSelectors(): readonly string[] {
	const selectors: unknown = Reflect.get(
		globalThis,
		HELD_EXIT_SELECTORS_GLOBAL
	);
	return Array.isArray(selectors) ? selectors : [];
}

/** Called before each story renders: the selectors held by the previous story do not carry over. */
export function resetHeldExitSelectors(): void {
	Reflect.set(globalThis, HELD_EXIT_SELECTORS_GLOBAL, []);
}

/** Called by `HoldExitStyle`: the style check must still find an element matching `selector` when it measures. */
export function publishHeldExitSelector(selector: string): void {
	Reflect.set(globalThis, HELD_EXIT_SELECTORS_GLOBAL, [
		...readSelectors(),
		selector,
	]);
}

/** One message per held selector that no element of the page matches anymore. */
export function findVanishedHeldElements(): readonly string[] {
	return readSelectors()
		.filter((selector) => document.querySelector(selector) === null)
		.map(
			(selector) =>
				`held element gone before the measure: nothing matches "${selector}", so the page measured is empty`
		);
}
