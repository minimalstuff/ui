/** A request to the test server that Chrome ended on a network error. */
export type NetLogError = {
	readonly time: string;
	readonly errorName: string;
	readonly errorCode: number;
	readonly url: string;
};

type NetLogConstants = {
	readonly timeTickOffset: number;
	readonly eventNames: ReadonlyMap<unknown, string>;
	readonly errorNames: ReadonlyMap<unknown, string>;
	readonly urlRequestSourceType: unknown;
};

type JsonRecord = Readonly<Record<string, unknown>>;

/** The events that state how a request ended. Errors on lower layers may be followed by a successful retry. */
const REQUEST_OUTCOME_EVENTS: readonly string[] = [
	'REQUEST_ALIVE',
	'URL_REQUEST_START_JOB',
	'FAILED',
];

/** How Chrome ends the request of a WebSocket that opened: it left HTTP, nothing failed. */
const SUCCESSFUL_UPGRADE_ERROR = 'ERR_WS_UPGRADE';

const TEST_SERVER_HOSTNAMES: readonly string[] = [
	'localhost',
	'127.0.0.1',
	'[::1]',
];

class UnreadableNetLogError extends Error {
	readonly code = 'E_UNREADABLE_NET_LOG';
}

function isRecord(value: unknown): value is JsonRecord {
	return typeof value === 'object' && value !== null;
}

function parseJson(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

function invertNames(names: unknown): ReadonlyMap<unknown, string> {
	if (!isRecord(names)) {
		throw new UnreadableNetLogError('The network log lacks its constants');
	}
	return new Map(Object.entries(names).map(([name, code]) => [code, name]));
}

/** The first line of a Chrome network log holds every constant of the file. */
function readConstants(line: string): NetLogConstants {
	const parsed = parseJson(`${line.replace(/,\s*$/, '')}}`);
	if (!isRecord(parsed) || !isRecord(parsed.constants)) {
		throw new UnreadableNetLogError('This is not a Chrome network log');
	}
	const { constants } = parsed;
	if (!isRecord(constants.logSourceType)) {
		throw new UnreadableNetLogError('The network log lacks its constants');
	}
	return {
		timeTickOffset: Number(constants.timeTickOffset),
		eventNames: invertNames(constants.logEventTypes),
		errorNames: invertNames(constants.netError),
		urlRequestSourceType: constants.logSourceType.URL_REQUEST,
	};
}

/** One event per line, closed by `,` or by `],` on the last one. A browser killed mid-write leaves a partial line. */
function parseEventLine(line: string): JsonRecord | undefined {
	const parsed = parseJson(line.replace(/\]?,\s*$/, ''));
	return isRecord(parsed) ? parsed : undefined;
}

function isTestServerUrl(url: string): boolean {
	const parsed = URL.parse(url);
	return parsed !== null && TEST_SERVER_HOSTNAMES.includes(parsed.hostname);
}

function readNetError(
	event: JsonRecord,
	params: JsonRecord,
	constants: NetLogConstants
): Omit<NetLogError, 'url'> | undefined {
	const eventName = constants.eventNames.get(event.type) ?? '';
	if (!REQUEST_OUTCOME_EVENTS.includes(eventName)) return undefined;
	const errorCode = params.net_error;
	if (typeof errorCode !== 'number' || errorCode === 0) return undefined;
	const errorName = constants.errorNames.get(errorCode) ?? 'UNKNOWN';
	if (errorName === SUCCESSFUL_UPGRADE_ERROR) return undefined;
	return {
		time: new Date(Number(event.time) + constants.timeTickOffset).toISOString(),
		errorName,
		errorCode,
	};
}

/** Reads a Chrome network log line by line, as one run writes tens of megabytes. */
export async function findNetLogErrors(
	lines: AsyncIterable<string>
): Promise<NetLogError[]> {
	let constants: NetLogConstants | undefined;
	const urls = new Map<unknown, string>();
	const errors = new Map<unknown, Omit<NetLogError, 'url'>>();
	for await (const line of lines) {
		if (constants === undefined) {
			constants = readConstants(line);
			continue;
		}
		const event = parseEventLine(line);
		if (!event || !isRecord(event.source) || !isRecord(event.params)) continue;
		if (event.source.type !== constants.urlRequestSourceType) continue;
		const { id } = event.source;
		if (typeof event.params.url === 'string') urls.set(id, event.params.url);
		const error = readNetError(event, event.params, constants);
		if (error) errors.set(id, error);
	}
	if (constants === undefined) {
		throw new UnreadableNetLogError('The network log is empty');
	}
	return [...errors].flatMap(([id, error]) => {
		const url = urls.get(id);
		return url && isTestServerUrl(url) ? [{ ...error, url }] : [];
	});
}
