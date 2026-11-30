import { RADIUS_FAMILY_TOKENS } from '#theme/radius_family_tokens.ts';

const FAMILY_NAME_PREFIX = '--ms-radius-';

/**
 * The radius families as theme keys, so `ms-rounded-<family>` and its corner
 * variants generate. The value is a placeholder: the generated rule reads the
 * family token by name.
 */
export const LIBRARY_RADIUS_FAMILIES: Readonly<Record<string, string>> =
	Object.fromEntries(
		RADIUS_FAMILY_TOKENS.map(({ name, value }) => [
			name.slice(FAMILY_NAME_PREFIX.length),
			value,
		])
	);
