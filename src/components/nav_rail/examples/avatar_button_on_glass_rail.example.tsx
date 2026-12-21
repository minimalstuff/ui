import type { CSSProperties } from 'react';

import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { MenuItem } from '#components/menu_item/menu_item';
import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailLink } from '#components/nav_rail/nav_rail_link';
import { NavRailMenu } from '#components/nav_rail/nav_rail_menu';

export const NARROW_RAIL_WIDTH_PX = 84;
const TALL_HEIGHT = '40rem';

const NARROW_GLASS_HOOKS = {
	'--ms-nav-rail-width': `${NARROW_RAIL_WIDTH_PX}px`,
	'--ms-nav-rail-bg':
		'color-mix(in oklab, var(--ms-color-surface-overlay) 60%, transparent)',
	'--ms-nav-rail-backdrop-filter': 'blur(14px)',
	background:
		'linear-gradient(135deg, var(--ms-color-primary), var(--ms-color-success))',
} as CSSProperties;

const ignoreClick = (): void => undefined;

export function AvatarButtonOnGlassRailExample() {
	return (
		<div style={NARROW_GLASS_HOOKS}>
			<div className="flex" style={{ height: TALL_HEIGHT }}>
				<NavRail
					aria-label="Primary, glass avatar"
					footer={
						<NavRailMenu
							avatar={<Avatar name="Sonny Dev" decorative size="xs" />}
							label="Account"
						>
							<MenuItem onClick={ignoreClick}>Profile</MenuItem>
							<MenuItem onClick={ignoreClick}>Sign out</MenuItem>
						</NavRailMenu>
					}
				>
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
				</NavRail>
			</div>
		</div>
	);
}
