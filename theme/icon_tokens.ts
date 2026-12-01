import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

import { buildIconImage } from '#theme/build_icon_image.ts';
import {
	ICON_DEFINITIONS,
	type IconDefinition,
} from '#theme/icon_definitions.ts';
import type { ValueToken } from '#theme/token_types.ts';

type IconifyIcon = {
	readonly body: string;
	readonly width?: number;
	readonly height?: number;
};

type IconifyCollection = {
	readonly icons: Readonly<Record<string, IconifyIcon>>;
	readonly width?: number;
	readonly height?: number;
};

export class UnknownIconError extends Error {
	readonly code = 'E_UNKNOWN_ICON';
}

const DEFAULT_ICON_SIZE = 24;
const requireFromHere = createRequire(import.meta.url);
const collections = new Map<string, IconifyCollection>();

function isIconifyCollection(value: unknown): value is IconifyCollection {
	return typeof value === 'object' && value !== null && 'icons' in value;
}

function loadCollection(collection: string): IconifyCollection {
	const cached = collections.get(collection);
	if (cached) return cached;
	const path = requireFromHere.resolve(
		`@iconify-json/${collection}/icons.json`
	);
	const parsed: unknown = JSON.parse(readFileSync(path, 'utf8'));
	if (!isIconifyCollection(parsed)) {
		throw new UnknownIconError(`${collection} is not an Iconify collection`);
	}
	collections.set(collection, parsed);
	return parsed;
}

function buildCollectionImage(
	collectionName: string,
	iconName: string
): string {
	const collection = loadCollection(collectionName);
	const icon = collection.icons[iconName];
	if (!icon) {
		throw new UnknownIconError(`${collectionName}:${iconName} does not exist`);
	}
	return buildIconImage(
		icon.width ?? collection.width ?? DEFAULT_ICON_SIZE,
		icon.height ?? collection.height ?? DEFAULT_ICON_SIZE,
		icon.body
	);
}

function buildImage(definition: Readonly<IconDefinition>): string {
	if ('body' in definition) {
		return buildIconImage(
			definition.viewBoxSize,
			definition.viewBoxSize,
			definition.body
		);
	}
	return buildCollectionImage(definition.collection, definition.name);
}

/**
 * One `--ms-icon-<key>` token per icon of the library, each a whole
 * `url("data:image/svg+xml,...")` generated from the Iconify collections
 * (dev dependencies: nothing of them ships at runtime).
 */
export const ICON_TOKENS: readonly ValueToken[] = ICON_DEFINITIONS.map(
	(definition): ValueToken => ({
		type: 'value',
		family: 'icon',
		kind: 'contract',
		name: `--ms-icon-${definition.key}`,
		value: buildImage(definition),
		description: `Image of the ${definition.key} icon: a whole url() the ms-icon-${definition.key} mask draws in the text colour.`,
	})
);
