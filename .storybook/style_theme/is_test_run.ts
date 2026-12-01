/** Whether Vitest runs the stories: `test:stories`, the style snapshot and the style check. Storybook itself runs in `development` or `production` mode. */
export function isTestRun(): boolean {
	return import.meta.env.MODE === 'test' || Boolean(import.meta.env.VITEST);
}
