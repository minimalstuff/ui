import { useState } from 'react';

import { MenuGroup } from '#components/menu_group/menu_group';
import { MenuItem } from '#components/menu_item/menu_item';

const THEMES = [
	{ value: 'light', label: 'Light', icon: 'i-mdi-white-balance-sunny' },
	{ value: 'dark', label: 'Dark', icon: 'i-mdi-weather-night' },
	{ value: 'system', label: 'System', icon: 'i-mdi-monitor' },
] as const;

export function ThemeChoiceExample() {
	const [theme, setTheme] = useState<string>('dark');

	return (
		<div role="menu" aria-label="Appearance" className="w-48">
			<MenuGroup label="Theme">
				{THEMES.map(({ value, label, icon }) => (
					<MenuItem
						key={value}
						icon={icon}
						selected={theme === value}
						onClick={() => setTheme(value)}
					>
						{label}
					</MenuItem>
				))}
			</MenuGroup>
		</div>
	);
}
