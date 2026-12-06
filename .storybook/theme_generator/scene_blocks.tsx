import type { ReactNode } from 'react';

import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { Card } from '#components/card/card';

type ChildrenProps = { children: ReactNode };

export const Line = ({ children }: Readonly<ChildrenProps>) => (
	<div className="s-line">{children}</div>
);

export const Stack = ({ children }: Readonly<ChildrenProps>) => (
	<div className="s-stack">{children}</div>
);

type SplitProps = { start: ReactNode; end: ReactNode };

export const Split = ({ start, end }: Readonly<SplitProps>) => (
	<div className="s-split">
		{start}
		{end}
	</div>
);

type SceneCardProps = {
	title?: string;
	description?: string;
	children: ReactNode;
};

export const SceneCard = ({
	title,
	description,
	children,
}: Readonly<SceneCardProps>) => (
	<Card headingLevel={3} title={title} description={description}>
		<Stack>{children}</Stack>
	</Card>
);

type BadgeColor = 'primary' | 'neutral' | 'danger' | 'success' | 'warning';

type PersonProps = {
	name: string;
	email: string;
	badge: string;
	color: BadgeColor;
};

export const Person = ({
	name,
	email,
	badge,
	color,
}: Readonly<PersonProps>) => (
	<Split
		start={
			<div className="s-person">
				<Avatar name={name} />
				<div>
					<strong>{name}</strong>
					<small>{email}</small>
				</div>
			</div>
		}
		end={
			<Badge color={color} variant="subtle">
				{badge}
			</Badge>
		}
	/>
);

type BarsProps = { values: readonly number[]; label: string };

export const Bars = ({ values, label }: Readonly<BarsProps>) => (
	<figure className="s-bars" aria-label={label}>
		{values.map((value) => (
			<i key={`${label}-${value}`} style={{ height: `${value}%` }} />
		))}
	</figure>
);
