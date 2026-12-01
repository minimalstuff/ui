import type { BrowserCommand } from 'vitest/node';

import { buildProbeTheme, type ProbeTheme } from '#theme/build_probe_theme.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

let probeTheme: ProbeTheme | undefined;

/** The probe theme (spec 9.3) built from the token manifest: the browser cannot load the manifest itself. */
export const readProbeTheme: BrowserCommand<[]> = () => {
	probeTheme ??= buildProbeTheme(TOKEN_MANIFEST);
	return probeTheme;
};
