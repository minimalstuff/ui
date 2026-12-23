import {
	useEffect,
	useId,
	useState,
	useSyncExternalStore,
	type CSSProperties,
} from 'react';

import { Button } from '#components/button/button';
import { Modal } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';
import { toast } from '#components/toast/toast';
import { Toaster, type ToasterDefaults } from '#components/toast/toaster';
import type { ToasterState } from '#components/toast/toaster.states';

const PERSISTENT_DURATION = 0;
const TIMED_DURATION_MS = 600_000;
const LOADING_RESOLVE_DELAY_MS = 2000;
const BUTTON_ROW_STYLE: CSSProperties = {
	display: 'flex',
	flexWrap: 'wrap',
	gap: '0.75rem',
};

const hostIds: string[] = [];
const hostListeners = new Set<() => void>();

function notifyHosts(): void {
	for (const listener of hostListeners) listener();
}

function subscribeToHosts(listener: () => void): () => void {
	hostListeners.add(listener);
	return () => {
		hostListeners.delete(listener);
	};
}

function useIsFirstHost(): boolean {
	const hostId = useId();

	useEffect(() => {
		hostIds.push(hostId);
		notifyHosts();
		return () => {
			hostIds.splice(hostIds.indexOf(hostId), 1);
			notifyHosts();
		};
	}, [hostId]);

	return useSyncExternalStore(
		subscribeToHosts,
		() => hostIds[0] === hostId,
		() => false
	);
}

/** Mounts the `Toaster` unless another host already did: the playground and every state of the gallery each render one, and a second `Toaster` renders nothing and warns. */
function ToasterHost(props: Readonly<ToasterDefaults>) {
	const isFirstHost = useIsFirstHost();

	return isFirstHost ? <Toaster {...props} /> : null;
}

function openModal(): void {
	void Modal.call({
		title: 'Settings',
		children: (
			<>
				<Button onClick={() => toast.success('Saved from the modal')}>
					Toast from the modal
				</Button>
				<ModalFooter>
					<Button>Footer action</Button>
				</ModalFooter>
			</>
		),
	});
}

function openSheet(): void {
	void Modal.call({
		title: 'Sheet',
		phoneLayout: 'sheet',
		children: (
			<>
				<Button onClick={() => toast.success('Saved from the sheet')}>
					Toast from the sheet
				</Button>
				<ModalFooter>
					<Button>Footer action</Button>
				</ModalFooter>
			</>
		),
	});
}

function ignoreAction(): void {}

function showLoadingThenSuccess(): void {
	const id = toast.loading('Uploading the file.');
	setTimeout(
		() => toast.success('File uploaded.', { id }),
		LOADING_RESOLVE_DELAY_MS
	);
}

/** The buttons that show toasts, and the `Toaster` that renders them with the props of the playground. */
export function ToasterDemo(props: Readonly<ToasterDefaults>) {
	const [persistentCount, setPersistentCount] = useState(0);

	const showPersistent = () => {
		toast(`Persistent ${persistentCount + 1}`, {
			duration: PERSISTENT_DURATION,
		});
		setPersistentCount((count) => count + 1);
	};

	return (
		<>
			<div style={BUTTON_ROW_STYLE}>
				<Button
					color="neutral"
					onClick={() => toast('The list is up to date.')}
				>
					Info
				</Button>
				<Button
					onClick={() =>
						toast.success('Saved.', { description: 'Your changes are live.' })
					}
				>
					Success
				</Button>
				<Button
					color="warning"
					onClick={() => toast.warning('Disk almost full.')}
				>
					Warning
				</Button>
				<Button
					color="danger"
					onClick={() => toast.error('Could not update the list.')}
				>
					Error
				</Button>
				<Button color="neutral" onClick={showLoadingThenSuccess}>
					Loading
				</Button>
				<Button
					variant="outline"
					onClick={() =>
						toast('Item removed', {
							id: 'removed',
							action: { label: 'Undo', onClick: ignoreAction },
						})
					}
				>
					Action
				</Button>
				<Button
					variant="outline"
					onClick={() => toast('Synced', { id: 'sync' })}
				>
					Same id
				</Button>
				<Button variant="outline" onClick={showPersistent}>
					Add persistent
				</Button>
				<Button variant="outline" onClick={openModal}>
					Open modal
				</Button>
				<Button variant="outline" onClick={openSheet}>
					Open sheet
				</Button>
			</div>
			<ToasterHost {...props} />
		</>
	);
}

/** Shows the toast of one state of the manifest, in the `Toaster` the gallery shares. */
export function ToasterStateDemo({
	tone = 'info',
	hasDescription = false,
	hasAction = false,
	isLoading = false,
	...defaults
}: Readonly<ToasterState>) {
	useEffect(() => {
		if (isLoading) {
			toast.loading('Toast loading');
			return;
		}
		toast[tone](`Toast ${tone}`, {
			description: hasDescription ? 'More about this toast.' : undefined,
			action: hasAction ? { label: 'Undo', onClick: ignoreAction } : undefined,
			duration: TIMED_DURATION_MS,
		});
	}, [tone, hasDescription, hasAction, isLoading]);

	return (
		<>
			<small>shows a toast</small>
			<ToasterHost {...defaults} />
		</>
	);
}
