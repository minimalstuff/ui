const FNV_OFFSET_BASIS = 0x81_1c_9d_c5;
const FNV_PRIME = 0x01_00_01_93;

/** Written out so UnoCSS finds every class; each pair is a base colour of the theme (`avatar-N`, `on-avatar-N`). */
const AUTO_COLOR_CLASSES: readonly string[] = [
	'ms-border-transparent ms-bg-avatar-1 ms-text-on-avatar-1',
	'ms-border-transparent ms-bg-avatar-2 ms-text-on-avatar-2',
	'ms-border-transparent ms-bg-avatar-3 ms-text-on-avatar-3',
	'ms-border-transparent ms-bg-avatar-4 ms-text-on-avatar-4',
	'ms-border-transparent ms-bg-avatar-5 ms-text-on-avatar-5',
	'ms-border-transparent ms-bg-avatar-6 ms-text-on-avatar-6',
];

function hashName(name: string): number {
	let hash = FNV_OFFSET_BASIS;
	for (const character of name) {
		hash = Math.imul(hash ^ (character.codePointAt(0) ?? 0), FNV_PRIME);
	}
	return hash >>> 0;
}

/** The colour classes the name picks, the same for every call with the same name. */
export function getAutoColorClasses(name: string): string {
	return AUTO_COLOR_CLASSES[hashName(name.trim()) % AUTO_COLOR_CLASSES.length];
}
