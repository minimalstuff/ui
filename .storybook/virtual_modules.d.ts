declare module 'virtual:ms-library-stylesheet';
declare module 'virtual:ms-consumer-stylesheet';

declare module 'virtual:ms-theme-sheets' {
	export const deriveSheet: string;
	export const probeSheet: string;
	export const exampleThemes: Readonly<Record<string, string>>;
}

declare module 'virtual:ms-theme-reference' {
	import type { ThemeReference } from '#theme/reference/theme_reference_types.ts';

	export const themeReference: ThemeReference;
}
