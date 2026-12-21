import { Badge } from '#components/badge/badge';
import { IconButton } from '#components/icon_button/icon_button';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailButton } from '#components/nav_rail/nav_rail_button';
import { NavRailLink } from '#components/nav_rail/nav_rail_link';

const TALL_HEIGHT = '40rem';
const LOGO_SIZE = 44;

const ignoreClick = (): void => undefined;

type DemoRailProps = {
	height?: string;
	label?: string;
};

export function DemoRail({
	height = TALL_HEIGHT,
	label = 'Primary',
}: Readonly<DemoRailProps>) {
	return (
		<div className="flex" style={{ height }}>
			<NavRail
				aria-label={label}
				header={
					<a href="#home" aria-label="My app">
						<span
							aria-hidden="true"
							className="i-mdi-hexagon-multiple block"
							style={{ width: LOGO_SIZE, height: LOGO_SIZE }}
						/>
					</a>
				}
				footer={
					<>
						<NavRailLink href="#settings" icon="i-mdi-cog">
							Settings
						</NavRailLink>
						<li className="flex justify-center">
							<Menu
								trigger={
									<IconButton
										icon="i-mdi-account-circle"
										aria-label="Account"
									/>
								}
							>
								<MenuItem onClick={ignoreClick}>Sign out</MenuItem>
							</Menu>
						</li>
					</>
				}
			>
				<NavRailLink href="#home" icon="i-mdi-home" aria-current="page">
					Home
				</NavRailLink>
				<NavRailButton icon="i-mdi-magnify" aria-expanded>
					Recherche
				</NavRailButton>
				<NavRailLink href="#watching" icon="i-mdi-play">
					Watching
				</NavRailLink>
				<NavRailLink
					href="#sort"
					icon="i-mdi-cards"
					aria-label="Sort, 7 to sort"
					badge={
						<Badge shape="count" size="xs" color="warning" variant="solid">
							7
						</Badge>
					}
				>
					Sort
				</NavRailLink>
				<NavRailLink href="#season" icon="i-mdi-calendar-plus">
					Season
				</NavRailLink>
				<NavRailLink href="#proposals" icon="i-mdi-creation">
					Propositions de listes
				</NavRailLink>
			</NavRail>
		</div>
	);
}
