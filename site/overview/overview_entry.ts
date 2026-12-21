import type { ComponentType } from 'react';

export type OverviewEntry = {
	readonly name: string;
	readonly Story: ComponentType;
	readonly isWide?: boolean;
};

export type OverviewGroup = {
	readonly label: string;
	readonly entries: readonly OverviewEntry[];
};
