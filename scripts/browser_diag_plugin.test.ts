// @vitest-environment node
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createServer, type ViteDevServer } from 'vite';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { browserDiagPlugin } from '#node-scripts/browser_diag_plugin.ts';

let directory: string;
let server: ViteDevServer;
let serverUrl: string;

beforeEach(async () => {
	directory = await mkdtemp(path.join(tmpdir(), 'ms-browser-diag-'));
	server = await createServer({
		configFile: false,
		root: directory,
		appType: 'custom',
		logLevel: 'silent',
		server: { port: 0, host: '127.0.0.1', ws: false, watch: null },
		optimizeDeps: { noDiscovery: true },
		plugins: [
			browserDiagPlugin(directory),
			{
				name: 'test-routes',
				configureServer(devServer) {
					devServer.middlewares.use('/cut', (request) => {
						request.socket.destroy();
					});
					devServer.middlewares.use('/fine', (_request, response) => {
						response.end('fine');
					});
				},
			},
		],
	});
	await server.listen();
	serverUrl = server.resolvedUrls?.local[0] ?? '';
});

afterEach(async () => {
	await server.close();
	await rm(directory, { recursive: true, force: true });
});

function readServerLog(): Promise<string> {
	return readFile(path.join(directory, 'vite-server.log'), 'utf8').catch(
		() => ''
	);
}

describe('browserDiagPlugin', () => {
	it('should log an error response with its date, status and url', async () => {
		await fetch(new URL('/missing.js', serverUrl));

		await expect
			.poll(readServerLog)
			.toMatch(/^\d{4}-\d\d-\d\dT\S+ http-error 404 GET \/missing\.js \d+ms$/m);
	});

	it('should log a request closed before its end', async () => {
		await fetch(new URL('/cut', serverUrl)).catch(() => {});

		await expect.poll(readServerLog).toMatch(/ closed-before-end \d+ GET /);
	});

	it('should log nothing when a request succeeds', async () => {
		await fetch(new URL('/fine', serverUrl));
		await fetch(new URL('/missing.js', serverUrl));

		await expect.poll(readServerLog).toContain('/missing.js');
		await expect(readServerLog()).resolves.not.toContain('/fine');
	});

	it('should log reloads and module updates but not empty updates', async () => {
		const { hot } = server.environments.client;

		hot.send({ type: 'update', updates: [] });
		hot.send({ type: 'full-reload', path: '/page.html' });
		hot.send({
			type: 'update',
			updates: [
				{
					type: 'js-update',
					path: '/module.js',
					acceptedPath: '/module.js',
					timestamp: 0,
				},
			],
		});

		const loggedMessages = (await readServerLog()).match(/ hmr .*/g);
		expect(loggedMessages).toEqual([
			expect.stringContaining('"full-reload"'),
			expect.stringContaining('/module.js'),
		]);
	});
});
