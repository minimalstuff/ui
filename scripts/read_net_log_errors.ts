import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

import { findNetLogErrors } from '#node-scripts/find_net_log_errors.ts';

const USAGE = 'Usage: node scripts/read_net_log_errors.ts <net_log.json>...';

type NetLogReport = {
	readonly isReadable: boolean;
	readonly messages: readonly string[];
};

async function reportNetLog(netLogPath: string): Promise<NetLogReport> {
	const lines = createInterface({
		input: createReadStream(netLogPath, 'utf8'),
		crlfDelay: Number.POSITIVE_INFINITY,
	});
	const errors = await findNetLogErrors(lines);
	return {
		isReadable: true,
		messages: errors.map(
			({ time, errorName, errorCode, url }) =>
				`${netLogPath} ${time} ${errorName} (${errorCode}) ${url}`
		),
	};
}

function reportUnreadableNetLog(
	netLogPath: string,
	error: unknown
): NetLogReport {
	const reason = error instanceof Error ? error.message : String(error);
	return { isReadable: false, messages: [`${netLogPath}: ${reason}`] };
}

async function run(netLogPaths: readonly string[]): Promise<number> {
	if (netLogPaths.length === 0) {
		console.error(USAGE);
		return 1;
	}
	const reports = await Promise.all(
		netLogPaths.map((netLogPath) =>
			reportNetLog(netLogPath).catch((error: unknown) =>
				reportUnreadableNetLog(netLogPath, error)
			)
		)
	);
	for (const { isReadable, messages } of reports) {
		const print = isReadable ? console.log : console.error;
		messages.forEach((message) => print(message));
	}
	return reports.every(({ isReadable }) => isReadable) ? 0 : 1;
}

process.exitCode = await run(process.argv.slice(2));
