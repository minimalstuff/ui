import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vitest/config';

const dirname = import.meta.dirname;

export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: {
			'#types/theme': path.resolve(dirname, 'src/types/theme.ts'),
		},
	},
	test: {
		include: [
			'src/**/*.test.{ts,tsx}',
			'scripts/**/*.test.ts',
			'theme/**/*.test.ts',
			'.storybook/**/*.test.{ts,tsx}',
			'site/**/*.test.{ts,tsx}',
		],
		exclude: ['**/node_modules/**', '**/*.browser.test.tsx'],
		environment: 'happy-dom',
		globals: true,
		setupFiles: ['./vitest.setup.ci.ts'],
	},
});
