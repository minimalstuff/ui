import { AppBar } from '#components/app_bar/app_bar';
import { Badge } from '#components/badge/badge';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { ChannelSwitch } from '#site/shell/channel_switch.tsx';
import { SearchButton } from '#site/shell/search_button.tsx';
import { StyleThemeSwitch } from '#site/shell/style_theme_switch.tsx';

const REPOSITORY_URL = 'https://github.com/minimalstuff/ui';

const Brand = () => (
	<span className="flex items-center gap-2">
		<strong className="text-sm text-[var(--ms-color-ink)]">
			minimalstuff/ui
		</strong>
		<Badge color="neutral" size="sm">
			{import.meta.env.SITE_VERSION}
		</Badge>
	</span>
);

export const TopBar = () => (
	<AppBar
		className="flex min-h-14 flex-wrap justify-between py-2"
		startClassName="flex-wrap gap-3"
		endClassName="flex-wrap gap-3"
		start={
			<>
				<SidebarToggle />
				<Brand />
				<ChannelSwitch />
			</>
		}
		end={
			<>
				<SearchButton />
				<StyleThemeSwitch />
				<ThemeToggle />
				<a className="underline" href={REPOSITORY_URL}>
					GitHub
				</a>
			</>
		}
	/>
);
