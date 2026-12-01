import { expect, test } from 'vitest';

import { HOOK_RULES } from '#theme/hook_rules.ts';
import { LISTED_TOKENS } from '#theme/listed_tokens.ts';

const HOOK_READ = /var\((--ms-[\w-]+),/g;

function listReadHooks(): string[] {
	return HOOK_RULES.flatMap(([, declarations]) =>
		Object.values(declarations).flatMap((value) =>
			Array.from(String(value).matchAll(HOOK_READ), ([, name]) => name)
		)
	);
}

test('should read only hooks that the manifest lists as hooks', () => {
	const hookNames = new Set(
		LISTED_TOKENS.filter(({ kind }) => kind === 'hook').map(({ name }) => name)
	);

	expect(listReadHooks().filter((name) => !hookNames.has(name))).toEqual([]);
});

test('should give every hook a fallback', () => {
	const hooksWithoutFallback = LISTED_TOKENS.filter(
		({ kind, fallback }) => kind === 'hook' && fallback === undefined
	).map(({ name }) => name);

	expect(hooksWithoutFallback).toEqual([]);
});
