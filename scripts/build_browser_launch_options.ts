import path from 'node:path';

type LaunchOptions = {
	readonly args: readonly string[];
};

/**
 * Chromium launch options of one test browser. With a diagnostic directory,
 * the browser also writes its network log to `<directory>/<logName>.json`;
 * without one, the base options come back untouched.
 */
export function buildBrowserLaunchOptions(
	baseOptions: LaunchOptions,
	diagDirectory: string | undefined,
	logName: string
): { args: string[] } {
	const args = [...baseOptions.args];
	if (diagDirectory === undefined) return { args };
	const netLogPath = path.join(diagDirectory, `${logName}.json`);
	return { args: [...args, `--log-net-log=${netLogPath}`] };
}
