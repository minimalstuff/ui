import { Badge } from '#components/badge/badge';
import { Button } from '#components/button/button';
import {
	Bars,
	Line,
	SceneCard,
	Split,
} from '#storybook/theme_generator/scene_blocks';

const NAVIGATION = ['Overview', 'Invoices', 'Customers', 'Settings'];
const CURRENT_ITEM = 'Invoices';
const CASH_FLOW = [22, 35, 30, 48, 44, 61, 55, 70, 66, 83, 74, 95];

type StatusColor = 'success' | 'warning' | 'danger' | 'neutral';

type StatProps = {
	label: string;
	value: string;
	change: string;
	color: StatusColor;
};

const Stat = ({ label, value, change, color }: Readonly<StatProps>) => (
	<SceneCard>
		<span className="s-label">{label}</span>
		<span className="s-figure">{value}</span>
		<Line>
			<Badge color={color} variant="subtle">
				{change}
			</Badge>
		</Line>
	</SceneCard>
);

type InvoiceProps = {
	name: string;
	amount: string;
	status: string;
	color: StatusColor;
};

const Invoice = ({ name, amount, status, color }: Readonly<InvoiceProps>) => (
	<tr>
		<td>{name}</td>
		<td>{amount}</td>
		<td>
			<Badge color={color} variant="subtle">
				{status}
			</Badge>
		</td>
	</tr>
);

const Navigation = () => (
	<nav className="s-nav" aria-label="Sample navigation">
		<strong>Atlas</strong>
		{NAVIGATION.map((item) => (
			<span
				key={item}
				className={item === CURRENT_ITEM ? 's-current' : undefined}
			>
				{item}
			</span>
		))}
	</nav>
);

export const DashboardScene = () => (
	<div className="s-app">
		<Navigation />
		<div className="s-main">
			<Split
				start={<h3>Invoices</h3>}
				end={
					<Line>
						<Button variant="outline" color="neutral" size="sm">
							Export
						</Button>
						<Button size="sm">New invoice</Button>
					</Line>
				}
			/>
			<div className="s-stats">
				<Stat
					label="Collected"
					value="€42,900"
					change="+8% this month"
					color="success"
				/>
				<Stat
					label="Outstanding"
					value="€6,120"
					change="4 invoices"
					color="warning"
				/>
				<Stat label="Overdue" value="€980" change="1 invoice" color="danger" />
			</div>
			<SceneCard title="Cash flow">
				<Bars values={CASH_FLOW} label="Cash flow, rising" />
			</SceneCard>
			<SceneCard title="Recent invoices">
				<table className="s-table">
					<thead>
						<tr>
							<th>Customer</th>
							<th>Amount</th>
							<th>Status</th>
						</tr>
					</thead>
					<tbody>
						<Invoice
							name="Northwind"
							amount="€2,400"
							status="Paid"
							color="success"
						/>
						<Invoice
							name="Lumen Studio"
							amount="€1,180"
							status="Pending"
							color="warning"
						/>
						<Invoice
							name="Orbit Labs"
							amount="€980"
							status="Overdue"
							color="danger"
						/>
						<Invoice
							name="Fjord & Co"
							amount="€3,050"
							status="Draft"
							color="neutral"
						/>
					</tbody>
				</table>
			</SceneCard>
		</div>
	</div>
);
