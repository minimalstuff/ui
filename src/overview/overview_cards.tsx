import { Alert } from '#components/alert/alert';
import { AppBar } from '#components/app_bar/app_bar';
import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { Button } from '#components/button/button';
import { Card } from '#components/card/card';
import { Chip } from '#components/chip/chip';
import { CopyButton } from '#components/copy_button/copy_button';
import { Highlight } from '#components/highlight/highlight';
import { IconButton } from '#components/icon_button/icon_button';
import { Kbd } from '#components/kbd/kbd';
import { MenuItem } from '#components/menu_item/menu_item';
import { Notice } from '#components/notice/notice';
import { Spinner } from '#components/spinner/spinner';
import { SplitButton } from '#components/split_button/split_button';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { Toolbar } from '#components/toolbar/toolbar';

const doNothing = () => undefined;

export function OverviewIconButton() {
	return <IconButton icon="i-mdi-close" aria-label="Close" />;
}

export function OverviewSplitButton() {
	return (
		<SplitButton
			startIcon="i-mdi-content-save-outline"
			menuLabel="More save options"
			onClick={doNothing}
			menu={
				<>
					<MenuItem icon="i-mdi-file-document-outline" onClick={doNothing}>
						Save as draft
					</MenuItem>
					<MenuItem icon="i-mdi-content-copy" onClick={doNothing}>
						Save a copy
					</MenuItem>
				</>
			}
		>
			Save
		</SplitButton>
	);
}

export function OverviewCopyButton() {
	return (
		<CopyButton value="npm install @minimalstuff/ui">
			{({ copied, copy }) => (
				<Button
					variant={copied ? 'outline' : 'solid'}
					color={copied ? 'success' : 'primary'}
					onClick={() => void copy()}
				>
					{copied ? 'Copied' : 'Copy'}
				</Button>
			)}
		</CopyButton>
	);
}

export function OverviewThemeToggle() {
	return <ThemeToggle />;
}

export function OverviewChip() {
	return <Chip pressed={false}>Action</Chip>;
}

export function OverviewSpinner() {
	return <Spinner />;
}

export function OverviewAppBar() {
	return (
		<AppBar
			start={
				<a href="/" className="font-medium hover:underline">
					Home
				</a>
			}
			title="Dashboard"
			end={<ThemeToggle size="sm" />}
		/>
	);
}

export function OverviewAvatar() {
	return <Avatar name="Sonny Dev" />;
}

export function OverviewBadge() {
	return <Badge>Badge</Badge>;
}

export function OverviewCard() {
	return (
		<div className="w-96">
			<Card>
				<p className="text-sm text-gray-700 dark:text-gray-300">
					sonny@example.com
				</p>
			</Card>
		</div>
	);
}

export function OverviewKbd() {
	return <Kbd>Ctrl</Kbd>;
}

export function OverviewHighlight() {
	return (
		<div className="text-gray-700 dark:text-gray-300">
			<Highlight
				text="The quick brown fox jumps over the lazy dog"
				ranges={[4, 9, 16, 19]}
			/>
		</div>
	);
}

export function OverviewToolbar() {
	return (
		<Toolbar aria-label="Formatting">
			<IconButton icon="i-mdi-format-bold" aria-label="Bold" />
			<IconButton icon="i-mdi-format-italic" aria-label="Italic" />
			<IconButton icon="i-mdi-format-underline" aria-label="Underline" />
		</Toolbar>
	);
}

export function OverviewAlert() {
	return (
		<div className="w-96 max-w-full">
			<Alert title="Heads up">Your changes are saved automatically.</Alert>
		</div>
	);
}

export function OverviewNotice() {
	return (
		<div className="w-[36rem] max-w-full">
			<Notice>3 suggestions are waiting for your review.</Notice>
		</div>
	);
}
