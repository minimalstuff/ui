import { describe, expect, it } from 'vitest';

import { parseChangelog } from '#site/changelog/parse_changelog.ts';

const CHANGELOG = `# Changelog

Intro.

## [2.0.0](https://example.com/compare/1.0.0...2.0.0) - 2026-01-02

### Added

- \`Chip\` is new.
- \`Button\` takes \`size\`,
  in three values.

### Fixed

- \`Menu\` closes on Escape.

## [1.0.0] - 2025-12-01

### Added

- First release.
`;

describe('parseChangelog', () => {
	it('should read the version, date and comparison link of each release', () => {
		const releases = parseChangelog(CHANGELOG);

		expect(
			releases.map(({ version, date, compareUrl }) => ({
				version,
				date,
				compareUrl,
			}))
		).toEqual([
			{
				version: '2.0.0',
				date: '2026-01-02',
				compareUrl: 'https://example.com/compare/1.0.0...2.0.0',
			},
			{ version: '1.0.0', date: '2025-12-01', compareUrl: undefined },
		]);
	});

	it('should give each item the kind of the heading it sits under', () => {
		const [release] = parseChangelog(CHANGELOG);

		expect(release.items.map(({ kind }) => kind)).toEqual([
			'Added',
			'Added',
			'Fixed',
		]);
	});

	it('should join the lines of an item that continues on the next line', () => {
		const [release] = parseChangelog(CHANGELOG);

		expect(release.items[1].text).toBe(
			'`Button` takes `size`, in three values.'
		);
	});

	it('should ignore the text before the first release', () => {
		expect(parseChangelog(CHANGELOG)).toHaveLength(2);
	});
});
