import 'virtual:ms-library-stylesheet';
import 'virtual:ms-consumer-stylesheet';
import '#site/site.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { SiteApp } from '#site/site_app.tsx';
import { applyStoredSiteTheme } from '#site/theme/use_site_theme.ts';
import { startThemeSync } from '#stores/theme_store/theme_store';

export class MissingRootElementError extends Error {
	readonly code = 'E_MISSING_ROOT_ELEMENT';
}

const rootElement = document.getElementById('root');
if (!rootElement) throw new MissingRootElementError('#root is not in the page');

startThemeSync();
applyStoredSiteTheme();

createRoot(rootElement).render(
	<StrictMode>
		<SiteApp />
	</StrictMode>
);
