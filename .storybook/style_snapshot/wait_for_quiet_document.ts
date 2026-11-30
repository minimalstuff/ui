const QUIET_PERIOD_MS = 300;
const MAXIMUM_WAIT_MS = 3000;

/**
 * Resolves once the document has had no DOM mutation for a quiet period (the
 * timers that unmount a closing panel or move focus have fired), or after a
 * maximum wait for a document that never settles.
 */
export function waitForQuietDocument(): Promise<void> {
	return new Promise((resolve) => {
		const observer = new MutationObserver(restartQuietTimer);
		let quietTimer = setTimeout(finish, QUIET_PERIOD_MS);
		const maximumTimer = setTimeout(finish, MAXIMUM_WAIT_MS);

		function restartQuietTimer(): void {
			clearTimeout(quietTimer);
			quietTimer = setTimeout(finish, QUIET_PERIOD_MS);
		}

		function finish(): void {
			observer.disconnect();
			clearTimeout(quietTimer);
			clearTimeout(maximumTimer);
			resolve();
		}

		observer.observe(document, {
			subtree: true,
			childList: true,
			attributes: true,
			characterData: true,
		});
	});
}
