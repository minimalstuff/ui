import { appendFileSync, mkdirSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import path from 'node:path';
import type { Plugin } from 'vite';

const SERVER_LOG_FILE_NAME = 'vite-server.log';

const SLOW_REQUEST_THRESHOLD_MS = 10_000;

const FIRST_ERROR_STATUS = 400;

type WriteLine = (message: string) => void;

function describeRequestProblem(
	response: ServerResponse,
	durationMs: number
): string | undefined {
	if (!response.writableFinished) return 'closed-before-end';
	if (response.statusCode >= FIRST_ERROR_STATUS) return 'http-error';
	if (durationMs > SLOW_REQUEST_THRESHOLD_MS) return 'slow';
	return undefined;
}

function watchRequest(
	request: IncomingMessage,
	response: ServerResponse,
	writeLine: WriteLine
): void {
	const startedAt = performance.now();
	const { method, url } = request;
	response.once('close', () => {
		const durationMs = Math.round(performance.now() - startedAt);
		const problem = describeRequestProblem(response, durationMs);
		if (problem === undefined) return;
		writeLine(
			`${problem} ${response.statusCode} ${method} ${url} ${durationMs}ms`
		);
	});
}

function describeHotMessage(message: unknown): string | undefined {
	if (typeof message !== 'object' || message === null) return undefined;
	if (!('type' in message)) return undefined;
	if (message.type === 'full-reload') return JSON.stringify(message);
	if (message.type !== 'update' || !('updates' in message)) return undefined;
	if (!Array.isArray(message.updates) || message.updates.length === 0) {
		return undefined;
	}
	return JSON.stringify(message);
}

/**
 * Writes what the test server saw go wrong to `<directory>/vite-server.log`,
 * after one line per server it watches: error responses, requests closed or slow, and the messages that reload or
 * update a page. Added only when `MS_BROWSER_DIAG` is set.
 */
export function browserDiagPlugin(directory: string): Plugin {
	/** Created while the config loads: Chrome writes its network logs there and may start before any server. */
	mkdirSync(directory, { recursive: true });
	const logPath = path.join(directory, SERVER_LOG_FILE_NAME);
	const writeLine: WriteLine = (message) => {
		appendFileSync(logPath, `${new Date().toISOString()} ${message}\n`);
	};
	return {
		name: 'ms-browser-diag',
		enforce: 'pre',
		configureServer: {
			order: 'pre',
			handler(server) {
				writeLine(`watching a test server of ${server.config.root}`);
				server.middlewares.use((request, response, next) => {
					watchRequest(request, response, writeLine);
					next();
				});
				const { hot } = server.environments.client;
				hot.send = new Proxy(hot.send.bind(hot), {
					apply(send, thisArgument, messageArguments) {
						const description = describeHotMessage(messageArguments[0]);
						if (description !== undefined) writeLine(`hmr ${description}`);
						return Reflect.apply(send, thisArgument, messageArguments);
					},
				});
			},
		},
	};
}
