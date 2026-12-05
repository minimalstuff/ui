import { describe, expect, it } from 'vitest';

import { findNetLogErrors } from '#node-scripts/find_net_log_errors.ts';

const TIME_TICK_OFFSET = Date.UTC(2026, 0, 1);

const CONSTANTS_LINE = `{"constants":${JSON.stringify({
	timeTickOffset: TIME_TICK_OFFSET,
	logEventTypes: {
		REQUEST_ALIVE: 1,
		URL_REQUEST_START_JOB: 2,
		HTTP_TRANSACTION_RESTART_AFTER_ERROR: 3,
	},
	logSourceType: { URL_REQUEST: 10, SOCKET: 11 },
	netError: {
		ERR_CONNECTION_CLOSED: -100,
		ERR_CONNECTION_REFUSED: -102,
		ERR_WS_UPGRADE: -173,
	},
})},`;

type EventInput = {
	readonly type: number;
	readonly sourceId: number;
	readonly sourceType?: number;
	readonly url?: string;
	readonly netError?: number;
};

function buildEventLine({
	type,
	sourceId,
	sourceType = 10,
	url,
	netError,
}: EventInput): string {
	return `${JSON.stringify({
		type,
		time: '1000',
		source: { id: sourceId, type: sourceType },
		params: { url, net_error: netError },
	})},`;
}

async function* toLines(lines: readonly string[]) {
	yield* lines;
}

function findErrorsIn(eventLines: readonly string[]) {
	return findNetLogErrors(
		toLines([CONSTANTS_LINE, '"events": [', ...eventLines])
	);
}

const REFUSED_REQUEST_LINES = [
	buildEventLine({ type: 2, sourceId: 1, url: 'http://localhost:23315/a.js' }),
	buildEventLine({ type: 2, sourceId: 1, netError: -102 }),
	buildEventLine({ type: 1, sourceId: 1, netError: -102 }),
];

describe('findNetLogErrors', () => {
	it('should report a failed request to the test server once, with its url, code and date', async () => {
		await expect(findErrorsIn(REFUSED_REQUEST_LINES)).resolves.toEqual([
			{
				time: '2026-01-01T00:00:01.000Z',
				errorName: 'ERR_CONNECTION_REFUSED',
				errorCode: -102,
				url: 'http://localhost:23315/a.js',
			},
		]);
	});

	it('should report nothing when requests succeed, even after a retried transport error', async () => {
		await expect(
			findErrorsIn([
				buildEventLine({
					type: 2,
					sourceId: 1,
					url: 'http://localhost:23315/a.js',
				}),
				buildEventLine({ type: 3, sourceId: 1, netError: -100 }),
				buildEventLine({ type: 1, sourceId: 1 }),
			])
		).resolves.toEqual([]);
	});

	it('should not call an opened WebSocket a failure', async () => {
		await expect(
			findErrorsIn([
				buildEventLine({ type: 2, sourceId: 1, url: 'ws://localhost:23315/' }),
				buildEventLine({ type: 1, sourceId: 1, netError: -173 }),
			])
		).resolves.toEqual([]);
	});

	it('should ignore failures of other hosts and of other sources than requests', async () => {
		await expect(
			findErrorsIn([
				buildEventLine({ type: 2, sourceId: 1, url: 'https://example.com/' }),
				buildEventLine({ type: 1, sourceId: 1, netError: -102 }),
				buildEventLine({
					type: 1,
					sourceId: 2,
					sourceType: 11,
					url: 'http://localhost:23315/',
					netError: -102,
				}),
			])
		).resolves.toEqual([]);
	});

	it('should still report failures when the log stops in the middle of a line', async () => {
		await expect(
			findErrorsIn([...REFUSED_REQUEST_LINES, '{"type":1,"sou'])
		).resolves.toHaveLength(1);
	});

	it('should read the last event of a complete log', async () => {
		const [start, , end] = REFUSED_REQUEST_LINES;
		await expect(
			findErrorsIn([start ?? '', (end ?? '').replace(/,$/, '],'), '}'])
		).resolves.toHaveLength(1);
	});

	it.each([
		{ name: 'empty', lines: [] },
		{ name: 'not a network log', lines: ['plain text'] },
	])(
		'should reject a file that is $name instead of calling it clean',
		async ({ lines }) => {
			await expect(findNetLogErrors(toLines(lines))).rejects.toMatchObject({
				code: 'E_UNREADABLE_NET_LOG',
			});
		}
	);
});
