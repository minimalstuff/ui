import { useDisableHotkeysWhileMounted } from '#hooks/use_disable_hotkeys_while_mounted/use_disable_hotkeys_while_mounted';

/** @internal turns the global hotkeys off for as long as it is mounted, so a dialog that unmounts itself after its exit gives them back at that moment. */
export function HotkeysDisabler(): null {
	useDisableHotkeysWhileMounted();
	return null;
}
