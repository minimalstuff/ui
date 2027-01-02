# Changelog

All notable changes to @minimalstuff/ui are written here for the people who use it. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- `SidebarProvider` takes `collapseBelow`, a window width in px below which the column collapses by itself. A toggle made below it is temporary: `onOpenChange` is not called and the saved preference is left as it is. The drawer of `overlayBelow` takes precedence.
- `Sidebar` takes `railSize="sm"` with `collapsed="rail"`: a 76px rail that highlights the whole entry, wraps labels on two lines then cuts them, and shows a shadow while more entries are below.
- On a `sm` rail, a cut label is shown in a tooltip on hover and keyboard focus (`collapsedTooltips={false}` turns it off).

## [6.4.1] - 2026-12-24

### Fixed

- `ConfirmModal`, `Modal`, `Drawer`, `BottomSheet` and `SidePanel`: a very long word in the body (a name without spaces, a URL) now wraps instead of making the dialog scroll sideways. Nothing to change in your code.

## [6.4.0] - 2026-12-23

### Added

- `toast.loading()`: a toast with a spinner that stays until dismissed (or for the `duration` you give). Show `toast.success` (or another tone) with its id to replace it in place.

## [6.3.0] - 2026-12-21

### Changed

- `Switch`: the off track now uses the new `neutral-strong` base colour (medium grey, gray-500 in light mode), so the thumb and the track reach the 3:1 contrast of WCAG 1.4.11 (1.24:1 before in light mode). This adds a 37th base colour to the theme contract: a stock or partial theme needs nothing, a theme that sets all its base colours by hand should add `neutral-strong`, and one whose `on-selected` is dark should choose a track light enough to keep 3:1 with it.

## [6.2.2] - 2026-12-21

### Fixed

- `Combobox` and `MultiCombobox`: the list is no longer clipped by a scrolling container such as the body of a `Modal`. It is drawn above it (fixed position) and follows the field, and the scroll position of a capped list no longer jumps back when the page scrolls or resizes. A list taller than its container no longer makes the container scroll. Nothing to change in your code.
- `Combobox` and `MultiCombobox`: Tab from the field goes straight to the next control. A list long enough to scroll was an extra tab stop in browsers that make scroll containers focusable, and inside a `Modal` the next Tab then jumped back to the first control.

## [6.2.1] - 2026-12-21

### Fixed

- `Combobox` and `MultiCombobox`: the dropdown panel now opens above the field when there is not enough room below it (and more above), for example near the bottom of a full-screen modal on a phone, and its list scrolls inside the room available instead of running off screen. The room is measured in the visible viewport (an on-screen keyboard counts) and re-measured on resize and scroll. Nothing to change in your code.

## [6.2.0] - 2026-12-20

### Added

- Every `icon` prop (and `startIcon`, `endIcon`, `menuIcon` of `Button` and `SplitButton`) accepts an element, such as an inline `<svg>`, as well as an icon class. The library sizes it like an icon class and hides it from screen readers. This lets an app that has no UnoCSS or Tailwind icon generator use its own SVGs; the README says so.
- `SidebarLink`, `SidebarButton` and `SidebarMenu` no longer need an `icon` or an `avatar`. An entry with neither reserves no space for a graphic in the open column, and shows the initial of its label in the narrowed `collapsed="icons"` and `"rail"` columns.
- `AppBar` takes `stackBelow` (`'md'`, `'lg'`, `'xl'` or `'never'`, the default): below that width the `title` moves to its own full-width row under `start` and `end`. It needs a `start` or an `end`. Also settable through `UIProvider`.
- `AppBar` takes `size`: `'sm'` (the default, unchanged) or `'md'`, a taller bar of about 48px in 14px text that holds 32px controls without overflow. Also settable through `UIProvider`.
- `Input` takes `startIcon` (a class or an element) and `end` (any content, such as a `Kbd`), drawn inside the field frame. They are decoration: clicks go through to the field, and neither changes its accessible name or the label's target. New `data-ms-slot` names `input-frame`, `input-start-icon` and `input-end`.
- `Avatar` takes `color="auto"`: the colour comes from the name, always the same for the same name, among six categorical colours (also settable through `UIProvider`). The 12 new base colours `avatar-1` to `avatar-6` and `on-avatar-1` to `on-avatar-6` make the contract 36 base colours; each pair keeps a 4.5:1 contrast in both modes and neighbouring colours alternate in luminosity. A theme that sets all its base colours by hand should add them, a stock or partial theme needs nothing.

## [6.1.0] - 2026-12-20

### Added

- `Sidebar`, with `SidebarProvider`, `SidebarToggle` (a small `ghost` button by default) and `useSidebar`: a navigation column with free content, shown and hidden by a button placed anywhere, sticky in the page on wide screens and opened over it as a drawer below `overlayBelow` (`md` by default), resizable when `onWidthChange` is given. New labels `showNavigation` and `hideNavigation`.
- `SidebarLink`, `SidebarButton`, `SidebarMenu` and `SidebarSection`: the entries of a `Sidebar`. A link or a button takes an `icon`, its label as `children`, a counter as `end` and controls beside it as `actions`; mark it with `aria-current` or `aria-pressed`. `SidebarMenu` opens a `Menu` from an `icon` or an `avatar`, and `SidebarSection` groups entries under a `title`. The corners of the entries read the `control` radius family. Each has its own `UIProvider` defaults and `data-ms-slot` names.
- `Sidebar` takes `collapsed`: `'hidden'` (the default) removes the column as before, `'icons'` narrows it to icons with their labels in tooltips (turn them off with `collapsedTooltips={false}`), and `'rail'` to the items of a `NavRail`. In both, a section title becomes a separator, a counter moves onto the icon (a `Badge` is drawn smaller there), the scrollbar is not drawn so the icons stay centred, and `actions` are not shown; on a small screen the column still opens expanded. Also settable through `UIProvider`. The `--ms-sidebar-icons-width` hook sets the width of the icons column; the rail uses `--ms-nav-rail-width`. `useSidebar().collapsedMode` can be `'icons'` or `'rail'`, and `SidebarToggle` is then named after the new labels `expandNavigation` and `collapseNavigation`.
- `SidePanel` and `Drawer` are resizable as soon as they get `onWidthChange`: drag the inner edge, use the arrow keys on it (Shift for larger steps, Home, End, Enter for the default width), or click its grip to go to the next width. Your app stores the width and passes it back as `width` (in px); double-click restores the default width of `size` and calls `onWidthChange(undefined)`. The handle straddles that edge: its grip shows on hover and on keyboard focus, and stays visible on touch screens. `minWidth` and `maxWidth` (280 and 720 by default, also settable through `UIProvider`) bound it, `resizeHandleClassName` styles the handle, and the labels are `resizePanel` and `resizePanelHint`. No handle below 640px.
- `Spinner` takes `shape="ring"`, a spinning three-quarter ring in place of the dots (also settable through `UIProvider`). The ring is drawn in the `primary` colour, and in the text colour inside a button, a link or a `Badge`; on another filled surface, set its colour with `iconClassName`. `--ms-icon-spinner-ring` replaces its drawing. Under `prefers-reduced-motion` the ring stays still and pulses slowly.
- `Spinner` takes `decorative`: no `role="status"`, no label, `aria-hidden`. Use it next to a text that already states the status, so screen readers hear it once. It announces nothing: if that text must be heard when it changes, announce it from your own live region. It cannot be combined with `label`.
- `Button`, `IconButton`, `SplitButton`, `CopyButton`, `Badge`, `Avatar` and `ConfirmModal` (`confirmColor`) accept `color="info"`, drawn with the `info` colour tokens: the same blue as `primary` by default, until your theme sets them apart. A `Record<ButtonColor, …>` or `Record<BadgeColor, …>` of your own needs an `info` entry to type-check.

### Changed

- In dark mode, the default `selected` colour is a lighter blue (blue-500), so that checked `Checkbox` and `Radio`, an active `Switch`, the tab indicator and the `OptionCard` border reach 3:1 on the surface. The check mark, the dash and the `Switch` thumb stay white. A theme that sets its own dark `selected` also sees `item-active` (focused menu item and active listbox option) derived a little darker.
- `ConfirmModal`: the cancel button is `subtle` (filled) instead of `outline`.
- `Modal`, `Drawer`, `BottomSheet` and `SidePanel`: the header buttons (close, full screen, collapse) are `ghost`, without a fill at rest.
- `variant` is documented with the role each value is for: `solid` primary, `subtle` secondary, `outline` on tinted surfaces and toggles, `ghost` for dense controls.
- `SidePanel` now animates when it sits in the page (from `overlayBelow` up, and with `overlayBelow="never"`): its column widens from 0 as it opens and narrows back as it closes, over `duration-normal`, while the page reflows. It stays instant under `prefers-reduced-motion`, for a panel already open on the first render and with `unstyled`. Set the panel width through the `--ms-side-panel-width-*` hooks, as a length: a width set by `panelClassName`, or a percentage, rewraps the content during the animation. Its header, body and footer now sit in a wrapper `<div>` inside the `<aside>`: a selector such as `aside > [data-ms-slot="side-panel-content"]` needs to drop the `>`.
- The buttons of an `info` `Alert` and of an `info` toast (action and close) use the `info` colour instead of `primary`: nothing changes visually unless your theme gives the two different colours.

### Fixed

- Components that animate their opening or closing (`SidePanel`, `Drawer`, `BottomSheet`, `Modal`, `Sidebar`, menus, popovers, tooltips, toasts) no longer cut that animation short on a busy page, where it can start late: a `SidePanel` column could stop short of its width, and the closing content was removed (and `onExitComplete` called) while it was still moving.
- Buttons, icon buttons, menu items, tabs and `Sidebar` entries no longer show an outline at rest in forced colours mode (Windows high contrast), so keyboard focus can be told apart. Borderless ones lose the frame they had by accident. Text fields and controls such as `Checkbox` keep theirs, and nothing changes outside forced colours.

## [6.0.0] - 2026-12-07

### Changed

- 6.0.0 is the stable release of the `6.0.0-next` series and adds nothing to `6.0.0-next.4`. Coming from 5.x, follow `docs/migration_v6.md` and read the `6.0.0-next.0` to `6.0.0-next.4` sections below: together they list every change since 5.10.0.

## [6.0.0-next.4] - 2026-12-07

### Added

- `NavRailMenu`: an account or "More" menu for the `NavRail`. A list item holding a `Menu` whose button is drawn like a `NavRailButton` (same width, height, focus ring, `icon` or `avatar`, `badge`), with `label` for the button and `children` for the menu items. `side` defaults to `right` and `align` to `end`; `panelClassName` styles the panel, and `UIProvider` can set its defaults (`NavRailMenu`). Its slots are `nav-rail-menu`, `nav-rail-menu-button`, `nav-rail-menu-button-pill`, `nav-rail-menu-button-icon` and `nav-rail-menu-panel`. Use it in place of a `NavRailButton` passed as the trigger of a `Menu`, which produced a `<li>` inside a `<span>`.

## [6.0.0-next.3] - 2026-12-07

### Added

- `SidePanel` reads `--ms-side-panel-width-sm`, `-md` and `-lg` (360px, 420px and 520px by default, still capped at its container): set `--ms-side-panel-width-sm: 300px` for a narrower panel. Unset, panels look as before.
- `SidePanel` takes `collapseIcon`, a UnoCSS icon class for the collapse button in place of the chevron (also settable through `UIProvider`).
- `NavRailButton` takes `avatar` in place of `icon`: a node drawn in the icon pill, typically `<Avatar decorative size="xs" />` for an account button. The label names the button.
- `Avatar` takes `decorative`: the avatar leaves the accessibility tree and has no accessible name, so a name written next to it is read once.

## [6.0.0-next.2] - 2026-12-06

### Changed

- `Badge` with `shape="count"` and `size="sm"` now has 6px of horizontal padding instead of 4px, like the `md` size: a single digit is no longer a circle (about 22px wide for 20px tall), and "12" goes from 22px to 26px wide.
- `BottomSheet`: with a `title` and no `handleLabel`, the handle is hidden from screen readers, since the close button in the header already has the same name. Tap and drag on the handle still close the sheet. A sheet without a `title`, or with a `handleLabel`, keeps the handle as a named button; it is a `div` instead of a `button` in the hidden case, so a test that queried it by role must use the close button.

## [6.0.0-next.1] - 2026-12-06

### Added

- `NavRail`, `NavRailLink` and `NavRailButton`: a vertical navigation rail for wide screens, with the same items as `TabBar`, a free `header` and a `footer` list pinned to the bottom. 88px wide by default; it reads `--ms-nav-rail-width`, `--ms-nav-rail-bg`, `--ms-nav-rail-backdrop-filter`, `--ms-nav-rail-border-color`, `--ms-nav-rail-active-color` and `--ms-nav-rail-active-pill-bg`. All three take `unstyled` and can be set through `UIProvider`; the items also take `radius`. Slots: `nav-rail`, `-header`, `-list`, `-footer`, `-link`, `-link-pill`, `-link-icon`, `-button`, `-button-pill`, `-button-icon`, `-item-badge`, `-item-label`.
- `SegmentedControl`: a single choice among a few options shown side by side, built on native radios (Tab enters the group once, arrows move and select). Controlled with `value` and `onChange`, named by the required `legend` (`hideLegend` keeps it for screen readers only). Options take `value`, `label`, `icon`, `accessibleLabel` and `disabled`. `labelVisibility="wide"` hides the label of options with an icon below the `sm` breakpoint, keeping it for screen readers (forced-colors mode keeps it visible). Also `size` (`'sm'` by default), `radius` (`tag` family), `fullWidth` and `unstyled`. Slots: `segmented-control`, `-legend`, `-track`, `-option`, `-indicator`, `-icon`, `-label`.
- `Chip`: a filter chip, a toggle button driven by `pressed` (`aria-pressed`). Pressed, it shows a checkmark on the `selected-soft` fill with a `selected` border. Optional `icon` and `badge` (part of the accessible name), `size` (`'sm'` by default), `radius` (`tag` family) and `unstyled`, all but the content settable through `UIProvider`. Slots: `chip`, `chip-check`, `chip-icon`, `chip-badge`. It has no group component: wrap related chips in a `<fieldset>` with a `<legend>`.
- `TabBarButton`: a `TabBar` item that is a button (search, "More"), drawn like `TabBarLink`; `aria-expanded="true"` gives it the current look.
- `TabBarLink` and `TabBarButton` labels carry the slot `tab-bar-item-label`, so an app can restyle the label alone, for example to let it wrap instead of ending with an ellipsis (see `docs/theming.md`).
- `TabBarLink` and `TabBarButton` take a `badge`, drawn at the top right of the icon and part of the accessible name.
- `TabBar` reads `--ms-tab-bar-bg`, `--ms-tab-bar-backdrop-filter`, `--ms-tab-bar-border-color`, `--ms-tab-bar-active-color` and `--ms-tab-bar-active-pill-bg`. Unset, the bar looks as before.
- `Tabs` read `--ms-tabs-active-color` (text and icon of the active tab), `--ms-tabs-idle-color` (inactive tabs), `--ms-tabs-indicator-color` (underline of the `line` variant) and `--ms-tabs-min-height` (the larger of it and `--ms-control-min-height` wins). Unset, tabs look as before.
- `Badge` takes `shape` (`'label'`, the default, or `'count'`): a counter with a fixed height per `size`, a minimum width equal to it, centred semibold tabular digits and pill corners unless `radius` is set.
- `Badge` reads `--ms-badge-bg`, `--ms-badge-color` and `--ms-badge-border-color`, which win over `color` and `variant`: set them to give a badge a tone of your own. `unstyled` ignores them.
- `BottomSheet`: `wideLayout="center"` (also settable through `UIProvider`) keeps the sheet below the `sm` breakpoint and turns it into a window centered in the viewport from it up: as wide as a `md` `Modal`, four rounded corners, no handle, no drag, toasts at the bottom (without a `title`, a button only screen readers see keeps the sheet closable on touch devices). `expandable` has no effect with it.
- `BottomSheet` can be named by `aria-label` instead of `title`: it then has no header row (no heading, close button or full-screen button), your content can draw its own title, and `expandable` is not accepted by the types. A sheet with neither name logs the same development warning as `Modal`.
- `BottomSheet`: `onClose` receives how the user closed it, `'escape'`, `'backdrop'`, `'close-button'`, `'handle'` or `'drag'` (type `BottomSheetCloseReason`). A callback without a parameter keeps working.
- `BottomSheet`: `handleLabel` names the handle, to say what closing does when it is not a plain close.
- `Notice` takes `as` (`'div'`, the default, `'output'` or `'section'`) to choose the element it renders. `as="output"` is announced like `role="status"` without passing a role; keep it mounted without text and fill it when the message appears. `ref` is now typed as `Ref<HTMLElement>`.
- `Toaster`: its two announcement regions (`role="status"` and `role="alert"`), and the pair rendered inside an open `Modal`, `ConfirmModal`, `Drawer` or `BottomSheet`, carry `data-ms-slot="toaster-announcer"`.

### Changed

- All dependencies are upgraded to their latest versions.
- `TabBarLink` labels stay on one line and end with an ellipsis instead of wrapping: shorten labels that do not fit their column. Zoom, larger text or user text spacing can truncate them too; the accessible name keeps the whole label.
- `BottomSheet`: the handle is now a button that closes the sheet on a tap or a click, exposed to screen readers and kept out of the tab order. It is named by `handleLabel`, then `closeLabel`, then the `close` label, so with a `title` two buttons can carry that name: in tests, target the header one by `data-ms-slot="bottom-sheet-close"`, or give the handle its own `handleLabel`. `data-ms-slot="bottom-sheet-handle"` is now a `<button>`.
- `BottomSheetProps` is now a union type that requires a `title` or an `aria-label`: an interface can no longer extend it (use an intersection), `Omit` or `Pick` over it merges the two cases and no longer type-checks when spread back (apply them to one case, `Extract<BottomSheetProps, { title: NonNullable<React.ReactNode> }>` for a titled sheet), and a `title` that may be `null` or `undefined` has to be narrowed first.
- **Breaking:** the `ThemeToggle` accessible name (and its tooltip) now says the action, "Switch to dark theme", instead of the current state, "Current theme: light". Tests that query the button by its old name (`getByRole('button', { name: 'Current theme: light' })`) must use the new one, which names the next theme in the `light` → `dark` → `system` cycle. The `currentTheme` label is replaced by `switchTheme(nextTheme)` (French: "Passer au thème sombre"), and `getAriaLabel` now receives the theme the button switches to, not the current one. To migrate, rename `labels={{ currentTheme }}` to `switchTheme` and word it as an action; a `getAriaLabel` that described the current theme must describe the next one.

### Fixed

- The default dark theme meets the 4.5:1 text contrast on two pairs that fell short: `on-selected` on `selected` (3.76, now about 5.3: checked Checkbox and Radio, active Switch) and `on-neutral` on `neutral-hover` (4.39: hover of the solid neutral fill). The dark `selected` default is now the same blue as in light mode, and its derived `item-active` keeps its look with the default theme. In dark mode, the derived `neutral-hover` and `item-active` are computed a little differently, so a theme that sets its own `neutral` or `selected` sees these two colours shift slightly.
- Icons you pass by class take the size the component gives them when your icon generator sizes them in `em` (UnoCSS `preset-icons`) and its stylesheet loads after `style.css`: `TabBar` and `NavRail` items 24px instead of 12px, and larger icons in `Button`, `IconButton`, `Tabs`, `Chip`, `SegmentedControl`, `MenuItem`, `Alert`, `Notice` and `Spinner` (`iconClassName`). Remove any size you added to make up for it.
- Icons (`ms-icon-*`) stay visible in forced-colors mode (Windows contrast themes), painted with the system text colour; they were erased with the background.
- `Popover` gives focus back to its trigger when the trigger component wraps its button in another element.
- `Modal`, `ConfirmModal`, `Drawer`, `BottomSheet` and `SidePanel` no longer pull focus back on close when your app has already moved it elsewhere on the page (the heading of a screen that replaces the content, for example). They still return it when focus is inside the closing dialog or panel, or on nothing.

## [6.0.0-next.0] - 2026-12-04

### Added

- `Notice`: a one-line message bar (decorative icon, text, optional `actions` at the end, optional close button through `onDismiss`) that wraps on narrow screens. `tone` (`info`, `success`, `warning`, `danger`) colours its icon and outline; `--ms-notice-color` gives it any other colour, and `--ms-notice-border-color`, `--ms-notice-bg` and `--ms-notice-backdrop-filter` restyle it. No role by default; `role="status"`, `"alert"` or `"note"`. Without text it renders as an empty element, so a `role="status"` notice can stay mounted and announce the text when it appears.
- `startThemeSync()`: call it once at startup, before the first render. It applies the stored theme to `<html>` and the `theme-color` metas, then keeps the theme store in step with other tabs and with the OS while the theme is `system`. It returns a cleanup function, does nothing on the server, and a second call while started returns the same cleanup.
- Colour tokens: every colour the library draws is read from a `--ms-color-<role>` token, 78 in all, 24 of them base colours (`primary`, `on-primary`, `surface`, `ink`, `focus`, `selected`...). Each has a `--ms-light-color-<role>` and a `--ms-dark-color-<role>` source. Write the sources on `:root` to theme the library; the resolved token the components read is `--ms-color-<role>`, switched to the dark source under the `dark` class of `<html>`. A resolved token set on `:root` applies to both modes, so use it only on a local element. The tokens are declared with no specificity, so your declarations win whatever the load order, and your stylesheet must load after `style.css` for your classes to beat the library's. The colours derived from the bases (hover, pressed, tints, text, borders) keep their stock values until you set them or load `derive.css`.
- Scale tokens: the radius scale `--ms-radius-sm`, `-md`, `-lg` and `-xl` (what `radius="md"` reads), the density unit `--ms-spacing` (0.25rem), the type scale `--ms-font-size-xs` to `-xl`, `--ms-line-height-xs` to `-xl` and `-relaxed`, `--ms-font-weight-medium` and `-semibold`, and `--ms-letter-spacing-tight`. Every component reads them, so redefining one rescales them.
- `--ms-toast-timer-opacity` (0.4) sets the opacity of the timer bar of a toast.
- Radius tokens: ten family tokens, `--ms-radius-control`, `-selector`, `-item`, `-floating`, `-panel`, `-dialog`, `-tag`, `-mark`, `-pill` and `-edge`, each the default radius of a group of components and each pointing at a step of the scale (`--ms-radius-sm` to `-xl`) or a constant.
- Border and focus tokens: `--ms-border-width` (1px), `--ms-border-width-thick` (2px), `--ms-focus-width` (2px) and `--ms-focus-offset-width` (2px).
- Shadow tokens: `--ms-shadow-raised`, `--ms-shadow-floating` and `--ms-shadow-dialog`, each with a `--ms-light-shadow-*` and a `--ms-dark-shadow-*` source holding the whole shadow.
- Typography tokens: `--ms-font-family` and the title tokens `--ms-heading-font-family`, `-font-weight`, `-font-size`, `-line-height` and `-letter-spacing`, read by the titles of `Modal`, `ConfirmModal`, `Drawer`, `BottomSheet` and `SidePanel` (the `Card` title reads the family and the weight).
- Effect tokens: `--ms-backdrop-filter` (the veil behind dialogs), `--ms-floating-backdrop-filter` (menus and popovers), `--ms-disabled-opacity`, `--ms-divider-opacity` (the `SplitButton` divider) and `--ms-press-scale` (a pressed button).
- Motion tokens: `--ms-duration-instant` (75ms), `-fast` (150ms), `-normal` (200ms) and `-slow` (250ms), `--ms-enter-scale` (the scale a modal, menu or popover opens from) and `--ms-enter-offset` (the distance a modal, tooltip or tab panel travels while it enters). The easings are `--ms-ease-out` and `--ms-ease-in-out`.
- Icon tokens: `--ms-icon-close`, `-loading`, `-check`, `-search`, `-chevron-left`, `-chevron-right`, `-chevron-down`, `-copy`, `-expand`, `-collapse`, `-help`, `-info`, `-success`, `-warning`, `-danger`, `-checkbox-check`, `-checkbox-indeterminate`, `-select-chevron`, `-loading-dots`, `-theme-light`, `-theme-dark` and `-theme-system`, each a whole `url("data:image/svg+xml,...")`. Set one to your own image to change that icon in every component that draws it.
- Dialog hooks: `Modal`, `ConfirmModal`, `Drawer`, `BottomSheet` and `SidePanel` read `--ms-dialog-bg`, `--ms-dialog-border-width` (no border by default, except `SidePanel` which keeps its 1px line), `--ms-dialog-border-color`, `--ms-dialog-padding-x`, `--ms-dialog-padding-top`, `--ms-dialog-padding-bottom`, `--ms-dialog-content-color`, `--ms-dialog-footer-padding-x`, `--ms-dialog-footer-padding-y` and `--ms-dialog-footer-border-color`. They are never declared: set them on `:root`, or on a panel through `panelClassName`. A `Drawer` and a `SidePanel` draw the border on the edge facing the page, a `BottomSheet` and a `Modal` sheet on the top edge only.
- `Modal` takes `size="full"`: the dialog fills the viewport minus the safe areas, on phones too, with square corners unless `radius` is set (it ignores `phoneLayout="sheet"` and the width and height hooks), and an open one moves the toasts to the top like a bottom sheet.
- Modal hooks: `--ms-modal-width` (100%; `fit-content` sizes one dialog to its content, set on the panel through `panelClassName`), never wider than the viewport, `--ms-modal-max-width-sm`, `-md`, `-lg` and `-xl` (one per size), and `--ms-modal-max-height`. The `xl` width is no longer capped by a fixed `max-w-4xl`: it is the hook, 56rem by default.
- Floating surface hooks: `Menu`, `ContextMenu`, `Popover`, `Combobox` and `MultiCombobox` read `--ms-floating-bg` and `--ms-floating-border-color` (also the dividers inside a menu and a `MultiCombobox` list). The toasts read `--ms-floating-bg` too, under its tone fill, so only the translucent fills of dark mode let it through; its border stays the colour of its tone (`--ms-color-<tone>-border`), `--ms-floating-border-color` does not reach it.
- Card hooks: `Card` reads `--ms-card-bg`, `--ms-card-border-color` and `--ms-card-backdrop-filter` (`none` by default, so a card is not the containing block of its `position: fixed` descendants until you set a filter).
- Kbd hooks: `Kbd` reads `--ms-kbd-bg`, `--ms-kbd-color`, `--ms-kbd-border-color`, `--ms-kbd-border-width`, `--ms-kbd-font-size`, `--ms-kbd-font-weight`, `--ms-kbd-radius` (used while the `radius` prop is absent), `--ms-kbd-text-transform` (`uppercase`; `none` keeps the case of the label) and `--ms-kbd-font-family` (the monospace font of the reset).
- `Kbd` forwards the native attributes of `<kbd>` and its `ref`, `aria-hidden` and `id` included.
- `--ms-button-font-weight` (medium) sets the font weight of every button.
- ThemeToggle hooks: `--ms-theme-toggle-light-color`, `--ms-theme-toggle-dark-color` and `--ms-theme-toggle-system-color` colour the icon of each mode (warning, muted text and primary text by default).
- `--ms-split-button-quiet-divider-opacity` (25 %) sets the divider of a ghost or subtle `SplitButton`; the solid one keeps `--ms-divider-opacity`.
- `UIProvider` takes `components`, the default props of a component type: `components={{ Button: { size: 'sm' }, Tabs: { tabListClassName: 'scrollable' }, Modal: { phoneLayout: 'sheet' } }}`. A prop of the instance wins, `className` and every `*ClassName` are added to the instance's, nested providers merge per component, and `unstyled={false}` on an instance cancels a provider's `unstyled`. It covers every component of the library that draws something (`Alert`, `AppBar`, `Avatar`, `Badge`, `BottomSheet`, `Button`, `Card`, `CharacterCount`, `Checkbox`, `CheckboxOptions`, `Combobox`, `ConfirmModal`, `ContextMenu`, `CopyButton`, `Drawer`, `Highlight`, `IconButton`, `Input`, `Kbd`, `Menu`, `MenuGroup`, `MenuItem`, `MenuSeparator`, `Modal`, `MultiCombobox`, `Notice`, `Popover`, `RadioOptions`, `Select`, `SidePanel`, `Spinner`, `SplitButton`, `Switch`, `TabBar`, `TabBarLink`, `Tabs`, `Textarea`, `ThemeToggle`, `Toaster`, `Toolbar` and `Tooltip`; `Modal.call` and `ConfirmModal.call` included), and only their appearance and layout props are accepted (`ButtonDefaults`... and `UIComponentDefaults` are exported). Parts the library builds inside another component, such as the close button of a `Modal`, follow the defaults of their parent, not those of `IconButton` or `Button`; components your app puts in them (a `Button` in a `Toolbar`, a `MenuItem` in a `Menu`) read their own.
- `useButtonClassName(options)` is `buttonClassName` with the `Button` defaults of the provider applied.
- Slots: every styled element of these components carries `data-ms-slot` (`button`, `modal-panel`, `tabs-list`, `input-field`, `combobox-option`, `menu-item`...), a stable hook for CSS such as `[data-ms-slot="modal-panel"]`. It stays when the component is `unstyled`, and an element that is a part of a parent carries the name of that part (`modal-close`, not `icon-button`).
- More slots: the required mark of `Input`, `Textarea`, `Select`, `Combobox` and `MultiCombobox` (`input-required`...), the title row of a `Card` (`card-header-row`) and of a `ConfirmModal` (`confirm-modal-title-row`), the invisible input of `Checkbox` and `Switch` (`checkbox-input`, `switch-input`) and the animated content of a `Tabs` panel (`tabs-panel-inner`) now carry `data-ms-slot`.
- New class props for the main parts: `headerClassName`, `footerClassName` and `closeButtonClassName` on `Modal`, `ConfirmModal`, `Drawer` and `BottomSheet` (`SidePanel` takes `headerClassName`, `footerClassName` and `collapseButtonClassName`); `className`, `panelClassName`, `backdropClassName`, `confirmButtonClassName` and `cancelButtonClassName` on `ConfirmModal`; `expandButtonClassName` on `BottomSheet`; `mainButtonClassName` and `menuButtonClassName` on `SplitButton`; `tabClassName` on `Tabs`; `headerClassName` on `Card`; `titleClassName`, `actionsClassName` and `dismissButtonClassName` on `Alert`; `className` on `ThemeToggle` and `Toaster` (the stack), `toastClassName` on `Toaster`. `CopyButton` takes `size`, `variant`, `color`, `radius`, `unstyled` and `className` for its icon button, and `SplitButton` defaults `menuAlign`.
- `@minimalstuff/ui/derive.css`: an optional stylesheet that recomputes the derived colour tokens (hover, pressed, text, border and soft tints of each tone, the muted and subtle text, the stronger borders, the scrollbar, the focus offset and invalid ring, the selection shades) from your base colours, in both modes. Loaded after `style.css`, a theme that sets only base sources (`--ms-light-color-primary`...) on `:root` gets matching states, and a derived token set by hand on `:root` still wins. `data-ms-theme="primary"` on an element recomputes, for the base colour redefined there (`--ms-color-primary`), the tokens derived from it and only those; a space separated list names several groups (`primary`, `neutral`, `info`, `danger`, `success`, `warning`, `ink`, `border`, `surface`, `selected`, typed `UIThemeGroup`). With the stock colours the result is the stock look. A browser without relative colour syntax with `calc()` (before Chrome 119, Safari 18, Firefox 128) keeps the stock derived colours.
- `Drawer`, `BottomSheet`, `Modal` and `ConfirmModal` take a `returnFocusRef` prop: when the dialog closes, focus goes to that element if it is in the page, instead of the element that opened the dialog. Use it when the opener may be gone by then (a deleted row, an emptied list), so focus lands in one move instead of falling to `<main>` first.
- `CheckboxOptions` and `RadioOptions` options take an `accessibleLabel`: the option's accessible name when its visible `label` is an abbreviation (`label: 'Lu'`, `accessibleLabel: 'Lundi'`). It must start with the visible label; a development warning says when it does not.

### Changed

- **Breaking:** importing the library no longer applies the stored theme nor listens to other tabs and to the OS; this is what lets bundlers drop unused code. Until now, importing the library applied the stored theme (and, since 5.3.0, the `theme-color` metas) and made `useThemeStore` and `ThemeToggle` follow other tabs and the system preference. `ThemeToggle`'s props and rendering are unchanged, but without `startThemeSync()` it and `useThemeStore` only apply a theme when the user changes it. To migrate, add this to your client entry, before rendering (not to a server-only entry):

  ```tsx
  import { startThemeSync } from '@minimalstuff/ui';

  startThemeSync();
  ```

  `THEME_INIT_SCRIPT` is unchanged (same hash) and is still needed to avoid a flash before your bundle runs. In development, a component that subscribes to the theme store, or a `setTheme` call, while the sync is not started logs a one-time warning.
- The `zustand` dependency now requires `^5.1.0` (was `^5.0.16`); consumers that pin their own `zustand` below 5.1.0 get it upgraded.
- The package now ships one ES module per component, with `sideEffects` limited to CSS files, so bundlers drop the components an app does not import (in a Vite 8.4 production build, an app that imports only `Button` now adds 2.6 kB of gzipped JavaScript instead of 19.5 kB, and one that imports only `Badge` adds 1.2 kB instead of 19.6 kB). **Breaking:** deep imports of `@minimalstuff/ui/dist/minimalstuff-ui.js` no longer work; import from `@minimalstuff/ui` instead.
- `Modal`, `Drawer`, `BottomSheet`, `Alert`, `SidePanel` and `CopyButton` no longer bring the tooltip positioning code (`@floating-ui/react-dom`) into your bundle through their internal buttons: an app that imports only `Modal` now adds 7.8 kB of gzipped JavaScript instead of 16.4 kB, with no visual or behaviour change.
- **Breaking:** every class the library puts on its elements now starts with `ms-` (and its icons with `ms-i-`). A class you pass through `className` now beats the library's base styles, and your own utilities (`rounded-md`, `w-full`...) no longer restyle library elements. Selectors that targeted a library class by name must use the new name.
- **Breaking:** the stylesheet no longer declares or reads `--colors-*`, `--radius-*`, `--spacing`, `--text-*`, `--fontWeight-*`, `--ease-*`, `--container-*`, `--default-*` or `--font-*`; the library's own values live under `--ms-*`. An app that redefined those variables to rebrand the library must set the `--ms-light-*` / `--ms-dark-*` colour tokens instead (the full mapping is in [docs/migration_v6.md](docs/migration_v6.md)).
- **Breaking:** the library has no `dark:` classes any more: dark mode switches colour tokens under the `dark` class of `<html>`. Dark mode rules are now as specific as light mode ones, so overrides of yours that used to lose in dark mode now win.
- `color-scheme` follows the theme on every library component and surface (menus, popovers, modals, drawers, tooltips, toasts), so native controls and scrollbars match the mode.
- `.tabs-panel-inner` is now `.ms-tabs-panel-inner`, and its `tabs-panel-in` animation `ms-tabs-panel-in`.
- Default colours: outline and ghost buttons are tinted with the soft tone on hover and press in dark mode, and neutral ones use `neutral-soft` in light mode.
- Default colours: a pressed solid `Button` or `IconButton` keeps its pressed fill on hover and press instead of changing shade.
- Default colours: every button, in every tone, now has the same blue focus outline.
- Default colours: the outline of the active option in a list is the focus colour in dark mode.
- Default colours: tone text (Button, Badge, Alert, ConfirmModal, character count) uses one shade per mode instead of 600 or 700 in light mode and 300 or 400 in dark mode.
- Default colours: the border of an invalid field, checkbox or option card is the danger text colour.
- Default colours: secondary text (descriptions, placeholders, helper text) is one grey in light mode instead of gray-500 and gray-600.
- Default colours: hovered menu items and list options use the soft neutral fill.
- Default colours: the border of an `Alert` in dark mode is the tone's border colour (a dark shade) instead of the tone at 30 %.
- Default colours: the border of a warning `Alert` in light mode is yellow-300 instead of yellow-400.
- Default colours: in dark mode, the indicator of `Tabs` and the check of a selected menu item are blue-500 (the selected colour) instead of blue-400, and a selected option card is filled with blue-500 at 20 % instead of blue-950 at 25 %.
- Default colours: the current `TabBarLink` fill is the selected-soft colour.
- Default colours: `MultiCombobox` chips, the segmented `Tabs` background and `Kbd` use the soft neutral fill.
- Default colours: the SplitButton divider of a neutral solid button is the text colour at 40 % instead of gray-400.
- Default colours: the `ThemeToggle` icons use the warning, neutral text and primary text colours.
- The `radius` prop of every component has no default written in the component any more: absent, it reads its radius family token, and an explicit value reads the scale, so `radius="md"` follows a `--ms-radius-md` you redefine. The rendering is unchanged, except for the two entries below, and `MenuItem` now reads `--ms-radius-item` (square by default).
- Default rendering: the `MultiCombobox` field and list use the medium radius instead of the small one, and the `Tooltip` uses the medium radius instead of the large one.
- The paddings that clear the safe areas, the heights of `Modal` and its sheet, the offsets of the toasts, the minimum height of the controls and of `Textarea`, and the touch target of the comboboxes are written in `--ms-spacing` steps, so changing `--ms-spacing` scales them with the rest.
- `Modal`, `ConfirmModal`, `Drawer`, `BottomSheet`, `SidePanel`, `Menu`, `ContextMenu`, `Popover`, `Tooltip` and toasts now stay mounted until their own exit transition or animation ends (with a safety timer read from the computed durations), instead of for a fixed 150 or 200 ms: a longer `--ms-duration-normal` or `--ms-duration-fast` no longer cuts the exit short, and an exit with no transition (reduced motion, `unstyled`, `display: none`) unmounts at once. `onExited` is called at that moment. The `Tabs` indicator slides for `--ms-duration-normal`.
- The icons of the library are drawn by the `ms-icon-<key>` classes (a mask of the `--ms-icon-<key>` token on the text colour) instead of the `ms-i-*` classes, and the checkbox marks are no longer inline SVG elements. Icon classes you pass through `icon` props keep working as before.
- Default rendering: the tab panel travels 4 px (`--ms-enter-offset`) instead of 6 px when it enters, and the panel animation and the indicator slide follow `--ms-ease-out` (the CSS `ease-out` curve was slightly softer).
- Default rendering: the icons of `ConfirmModal` are the outline `danger` and `success` icons of `Alert` (they were the filled ones).
- **Breaking:** a styled `Select` is now a row holding the native `select` and its chevron, so a selector that targeted the `select` as a direct child of its field, and layout classes (`flex-1`, `col-span-2`, margins, `self-*`) you put on the `select` through `className`, no longer position it in your layout: use `wrapperClassName`. `className` and `ref` still land on the native `select`; an `unstyled` `Select` renders the `select` alone, as before.
- A `Modal`, `ConfirmModal`, `Menu`, `ContextMenu` or `Popover` that is fading out is inert: its content can no longer be focused or clicked during the exit, a `ConfirmModal` ignores its buttons, the items of a closing menu cannot run twice, and the trigger of a closing menu or popover reads `aria-expanded="false"` at once.
- **Breaking:** the variable a locked page exposes on `<html>` is now `--ms-scrollbar-compensation` (it was `--scrollbar-compensation`). Rename it wherever you read it, for example `right: var(--ms-scrollbar-compensation, 0px)`.
- A `Modal` with `unstyled` now keeps its open and close animation and its reduced-motion handling (the fade of the backdrop, the scale or slide of the panel); it used to lose them. It still drops the background, border, shadow, radius, backdrop tint and the header and content typography and padding.
- `CheckboxOptions` and `RadioOptions` put their `id` on the `<fieldset>` (it was only the prefix of the option ids, which stay `${id}-0`, `${id}-1`…), so an error summary can link to the group. If your page already uses the same `id` on another element, rename one of them.
- `Button` receiving the `disabledReason` prop, even as `undefined` or `''`, is now always wrapped in a `<span>` (`display: contents` while there is no reason, so layout does not change). A parent selector that targets the button directly (`[&>button]:`, `space-x-*`, `divide-*`, `first:`/`last:` from a group) reaches the wrapper instead. Buttons that never receive the prop are unchanged.
- `Modal` and `ConfirmModal` return focus to `<main>` on close when the element that opened them is gone or never had focus (opened from a timer, or a click in Safari), instead of letting it fall to `<body>`. `Drawer` and `BottomSheet`, which already fell back to `<main>` when the opener was gone, now do it too when nothing had focus.

### Fixed

- Keyboard focus outline missing in production builds on `Button`, `IconButton`, `MenuItem`, `Tabs` and the other components that hide the browser outline: the minified stylesheet let `outline-hidden` override the `focus-visible` outline (`Checkbox`, `RadioOptions` and `Switch` focus rings were affected the same way). The `Switch` error ring also stayed red-500 in dark mode.
- `MenuSeparator` line was invisible unless your own stylesheet generated `border-t`: it now draws its top border by itself.
- A disabled `Switch`, `Checkbox`, `CheckboxOptions` and `RadioOptions` shows the not-allowed cursor instead of the pointer.
- The border of an invalid field is red in light mode again (a neutral border rule used to win over it).
- The close icon of `Alert` and toasts is 16 px (was 14 px) and the icon of a medium `IconButton` or `CopyButton` is 20 px (was 16 px), the sizes the components always declared: a story stylesheet used to override them.
- The chevron of a styled `Select` is now drawn: it never showed (its image class was broken). It follows the text colour, dims with a disabled select, and sits on the other side in a right-to-left page.
- `Button` keeps keyboard focus when its `disabledReason` appears or disappears (a countdown that ends, a check that finishes); it used to be recreated and focus fell to the page.
- `CheckboxOptions` and `RadioOptions` with `orientation="horizontal"` wrap their options onto several lines when they do not fit, instead of overflowing the screen. Nothing changes while they fit on one line.

## [5.10.0] - 2026-11-29

### Added

- `BottomSheet`: a modal sheet attached to the bottom edge at every viewport width, with the same focus handling, stacking and footer slot as `Drawer`. `height="auto"` fits the content and `height="fixed"` uses a stable height, both sized by the `--ms-sheet-height` custom property (default `85svh`). `expandable` adds a full-screen button in the header (`onExpandedChange` reports it), and dragging the handle or the header up also expands the sheet; an upward move in the body still scrolls. Drag the handle with a mouse or pen, or the header and body with a finger when the body is scrolled to the top, to close it; a dismiss guard that refuses puts it back in place. The sheet stays above the virtual keyboard. Dragging has been tested in Chromium only, not yet on a phone nor in iOS Safari.
- `SidePanel`: a non-modal panel docked to the right or left edge, named by its title as a complementary landmark. From `overlayBelow` up (1280 px by default) it sits in the page flow and the page reflows; below, it covers the page edge without a backdrop. It has a collapse button and closes on Escape. Focus only moves when you ask for it: `focusOnOpen` with `initialFocusRef` on open, `returnFocusRef` on close.
- `TabBar` and `TabBarLink`: a bottom navigation bar of icon links with a short label, built as a navigation list (not an ARIA tablist). The link with `aria-current="page"` is shown bold, in blue, with a filled pill behind its icon. `TabBarLink` works with router links such as TanStack Router's `createLink`.
- Larger touch targets, opt-in: the `--ms-control-min-height` CSS custom property. Set it (for example `2.75rem` under `@media (pointer: coarse)`, for 44 px targets on touch screens) to give `Button`, `IconButton` (width too), `Input`, `Select`, `Combobox`, `MultiCombobox` and `Tabs` a minimum height. Nothing changes while it is unset.
- `UILabels` takes the optional `enterFullScreen`, `exitFullScreen` and `collapsePanel` labels, translated in `FRENCH_UI_LABELS`.

### Changed

- Bottom toasts move to the top of the screen while a `BottomSheet` is open, at every width, so they never cover its footer.

## [5.9.0] - 2026-11-22

### Added

- `Button` takes a `disabledReason` prop: the button stays focusable but does nothing when activated, is exposed as `aria-disabled`, and shows the reason below it as its description. Use it instead of `disabled` when the user needs to know why the button cannot act yet.

## [5.8.0] - 2026-11-22

### Added

- `Card` takes a `titleSize` prop: `'sm'` shows a smaller title with less space under it, for cards in narrow containers such as a drawer. The default `'md'` changes nothing.

## [5.7.2] - 2026-11-22

### Fixed

- `toast.warning()`: screen readers now hear warning toasts politely, like info and success, instead of interrupting the user; only `toast.error()` is announced assertively, as an alert should be kept for blocking errors.

## [5.7.1] - 2026-11-15

### Fixed

- `Modal`: on devices with a status bar or gesture bar drawn over the page (Android edge to edge), the dialog now keeps clear of them (`env(safe-area-inset-*)` is added to its margins and height cap); nothing changes in a regular browser.
- `Drawer`: on devices with a status bar or gesture bar drawn over the page (Android edge to edge), the header and footer now clear the bars while the panel background still extends under them (`env(safe-area-inset-*)` padding on the panel, kept with `unstyled`); nothing changes in a regular browser.

## [5.7.0] - 2026-11-10

### Added

- `Popover`: `onOpenChange` now receives `{ reason }` as a second argument (`'trigger'`, `'escape'`, `'outside-pointer'`, `'focus-out'` or `'disabled'`), so you can tell why it opened or closed; existing one-argument callbacks keep working.

## [5.6.1] - 2026-11-10

### Fixed

- `Popover`, `Menu` and `ContextMenu` panels now cap their height to the space left in the viewport and scroll vertically, so tall content stays reachable on short screens or at high zoom; keyboard focus scrolls the focused item into view. The cap and scroll stay with `unstyled`.

## [5.6.0] - 2026-11-10

### Added

- `RadioOptions` and `CheckboxOptions` options take an optional `lang` (BCP 47 tag, e.g. `'fr'`), set as the `lang` attribute on the option's label and description so screen readers switch voice for an option written in another language, such as a language picker listing "Français". Nothing changes when it is omitted.

## [5.5.0] - 2026-11-09

### Added

- `Popover`: a non-modal panel anchored to a `trigger` that holds free content (radio groups, a segmented control, a disclosure) and stays open while the user makes several choices, unlike `Menu`. It takes `aria-label` or `aria-labelledby`, `isOpen`/`defaultOpen`, `onOpenChange` (called once per open or close, whatever the cause), `side`, `align`, `initialFocusRef`, `radius`, `unstyled`, `disabled`, `className` and `panelClassName`. It closes on Escape, a second trigger click, a pointer down outside or focus leaving it; focus returns to the trigger except after an outside click. Inside a `Modal`, Escape closes only the popover.
- `Toaster` and `toast()`: mount `<Toaster />` once at the app root, then call `toast(message)`, `toast.success`, `toast.warning` or `toast.error` from anywhere (also outside React) with an optional `description`, `action` and `duration`; each call returns the toast's id and `toast.dismiss(id)` closes it (all of them without id). Showing an id already on screen replaces that toast, restarts its timer and announces it again. Info and success close after 5 seconds; warning, error and any toast with an action stay until closed. Toasts look like `Alert`, sit above `Modal` and `Drawer`, and take `position` (`top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`, `bottom-right`, default `bottom-right`), `radius` and `unstyled`. On phones the stack spans the full width and moves to the top while a `Modal` with `phoneLayout="sheet"` is open; new `--ms-toast-offset-top` CSS custom property next to `--ms-toast-offset-bottom`. Screen readers hear only the new toast's text, also while a `Modal` or `Drawer` is open. Keyboard users press F8 to jump to the toasts and F8 again to go back, and Escape closes the focused toast (F8 does nothing while a `Modal` or `Drawer` is open).

### Changed

- `ToastProvider` and `useToast()` now render through `Toaster`: toasts take the `Alert` look, up to five show at once instead of three, errors join the same stack in order of arrival, a toast with an `action` and no `duration` stays until closed, and announcements come from live regions outside the "Notifications" region. Tests that look for a toast's text should query inside the region, for example `within(screen.getByRole('region', { name: 'Notifications' }))`, since the text also appears in the announcer. `useToast()` no longer throws outside a `ToastProvider`.
- `Modal` and `Drawer` now hold two empty live regions (`role="status"` and `role="alert"`) inside the dialog, where toasts are announced while it is open. A test that finds an error message with `within(dialog).getByRole('alert')` now matches several elements: query it by its text or name instead.
- Hovering a toast now pauses it through pointer events: a test that pauses a toast with `fireEvent.mouseEnter` should use `fireEvent.pointerEnter` with `pointerType: 'mouse'`, or `userEvent.hover`. A touch tap no longer pauses it.

### Deprecated

- `ToastProvider`, `useToast()` and their types `ToastProviderProps`, `ToastOptions`, `ToastTone` and `ToastApi`: mount `<Toaster />` once and call `toast()` instead. They keep working until the next major version.

### Fixed

- `Button` and `IconButton` optional props (`pressed`, `loading`, `size`, `variant`, `color`, `radius`, `startIcon`, `endIcon`...) now accept an explicit `undefined` under `exactOptionalPropertyTypes`.
- The `Button` loading spinner respects `prefers-reduced-motion`: it swaps to a static indicator instead of animating.

## [5.4.0] - 2026-11-08

### Added

- `Alert`: an in-page message box with a `tone` (`info`, `success`, `warning`, `danger`), an optional bold `title`, a default icon per tone (`icon` to replace it, `false` to hide it), an `actions` slot and a close button shown when `onDismiss` is set (named by `dismissLabel` or the `close` label). No role by default; pass `role="alert"` for an error that appears after an action, or `role="note"` for an aside. Takes `radius` (default `lg`) and `unstyled`.
- `ToastProvider` and `useToast()`: `show({ message, tone, duration, action, radius, unstyled })` displays a toast (tones `info`, `success`, `error`, each with its own icon) and returns its id, `dismiss(id)` closes it. At most three show at once, the timer pauses on hover and focus, errors are announced assertively and the others politely. The stack sits bottom-center on phones and bottom-right from the `sm` breakpoint; raise it above a bottom bar with the `--ms-toast-offset-bottom` CSS custom property. New optional `notifications` and `closeNotification` entries in `UILabels` (translated in `FRENCH_UI_LABELS`).

## [5.3.0] - 2026-11-08

### Added

- `Modal` takes a `phoneLayout` prop: `'sheet'` shows the dialog as a bottom sheet on phones (below the `sm` breakpoint) that slides up from the bottom edge and clears the safe area, while wider screens keep the centered dialog. The default `'center'` changes nothing.
- `useKeyboardScrollable({ label })` (or `{ labelledBy }`) makes a scroll container reachable by keyboard only while it overflows and holds nothing tabbable: it then gets a tab stop, a named `region` role and a focus outline. Spread `scrollableProps` on the container (it carries a ref, so a container shown later is picked up) and add `focusClassName` to its `className`.
- `THEME_INIT_SCRIPT` and `useThemeStore` keep `<meta name="theme-color">` in step with the theme when the meta has `data-light` and `data-dark` attributes, so an installed PWA's status bar follows dark mode. See the README for where to put the meta. The script changed: recompute its CSP hash.
- `Combobox` and `MultiCombobox`: while the list is open, PageDown and PageUp move the highlighted option by one visible page, stopping at the first and last option. Screen readers now hear each option's position in the list ("12 of 3000").
- `Combobox` and `MultiCombobox` take an `optionLabelOverflow` prop for labels too long for one line: `'wrap'` (default, unchanged) wraps every label; `'wrap-active'` truncates labels with an ellipsis except the highlighted option, which shows in full; `'truncate'` truncates every label. In both truncating modes a cut-off label shows in full in a native tooltip on hover, and lists of more than 100 options only render the visible options, so a list of thousands of options opens and scrolls fast. Pick `'wrap-active'` for long lists; `'truncate'` hides the end of long labels from keyboard users, keep it for short labels.
- `Combobox` and `MultiCombobox` take a `dropdownClassName` prop to style the dropdown panel, for example `w-96` or `min-w-80` to make it wider than the field. A panel wider than the field stays inside the viewport.

### Changed

- `Combobox` opens with the list scrolled to the selected option.

### Fixed

- `Checkbox` and `Switch` without a `label` no longer render an empty `<label>`, which could reduce the input's accessible name to "on". Name them with `aria-label`, `aria-labelledby` or an external `<label for>`; the click target covers the box (24px), or the whole card with `variant="card"`.
- `Tooltip`: Escape closes the bubble as soon as it starts opening. It used to be ignored until the enter animation had started, and the bubble then showed anyway.
- `Tooltip`: turning `disabled` on while the bubble is open now closes it. It used to come back on its own once re-enabled.
- `Checkbox` and `Switch` no longer warn in development that they need an accessible name when a `<label for>` or an enclosing `<label>` names them.
- `Combobox` and `MultiCombobox`: screen readers now announce "No results" when the list opens with no matching option, for example when typing again in a closed field. The text used to be in place before the live region was, so it was not read.

## [5.2.0] - 2026-11-06

### Added

- `Drawer` takes an `onExited` prop, called once per close when the exit animation has finished and the panel is unmounted (not when the drawer reopens during the exit, nor on an initial closed render).
- `dismissTopmostModal()` asks the topmost open `Modal`, `ConfirmModal` or `Drawer` to close as an Escape press would (dismiss guards are honoured, a non-dismissible dialog stays open) and returns `true` when a dialog consumed the call, `false` when none is open. Call it first from an Android back button handler.

## [5.1.0] - 2026-11-02

### Added

- `AppBar`: a thin application bar rendering a `<header>` (the `banner` landmark) with `start`, centered `title` and `end` slots, a minimum height that grows with enlarged text, safe-area aware horizontal padding, and `unstyled`, `startClassName`, `titleClassName` and `endClassName` to restyle it.
- `Combobox` takes a `filterOption` prop to replace how typed text matches options, for example to ignore accents.
- `MultiCombobox`: new `filterOption` prop to customise how the search field matches options (for example to ignore accents). The default match is unchanged.
- `Spinner`: a `role="status"` loading indicator with a `size`, an optional visible `label` (otherwise it announces the `loading` label to screen readers), the icon `Button` shows while loading, a static icon under `prefers-reduced-motion`, and `unstyled`, `className`, `iconClassName` and `labelClassName` to restyle it.
- `Button` and `IconButton` take a `pressed` prop for toggle buttons: it sets `aria-pressed` and a pressed look (dark fill plus an inset ring, not colour alone), and adds nothing when left `undefined`. It is for real `<button>` toggles.
- `buttonClassName(options)` returns the exact classes `Button` renders (`variant`, `color`, `size`, `radius`, `fullWidth`, `pressed`, `unstyled`, `className`), to style a router `<Link>` or an `<a>` as a button, focus ring included. Never put `aria-pressed` on a link: pair a selected link with `aria-current` instead.
- `CopyButton` renders a default icon button (copy icon, then a check while copied) when `children` is omitted, named by the new `label` prop or the new optional `copy` label of `UIProvider` (default "Copy"; a translated label set must add `copy`, otherwise the English fallback is used). The render-prop API is unchanged.
- `THEME_INIT_SCRIPT`: a tiny inline script that applies the saved theme to `<html>` before first paint, to avoid a light flash in dark mode. See the README.
- `FRENCH_UI_LABELS`: a complete French set of `UIProvider` labels.

### Changed

- `Select`, `Combobox`, `Tabs`, `RadioOptions` and `CheckboxOptions` now accept readonly arrays for `options` (and `items` for `Tabs`), so `as const` arrays can be passed directly.

## [5.0.1] - 2026-11-02

### Fixed

- `SplitButton` halves stay square where they meet when the app's own utilities load after `style.css`.

## [5.0.0] - 2026-11-02

### Breaking

- `Modal` requires a name: pass a non-empty `title` or an `aria-label`, never both. TypeScript now rejects a `Modal.call` with neither, with both, or with `title: undefined`/`null`; add a `title` or an `aria-label` to each Modal it reports. `ModalProps` is now a type alias of a union: replace `interface X extends ModalProps` with `type X = ModalProps & {...}`, and note that `Omit`/`Pick` on `ModalProps` drop the name requirement.

  ```tsx
  // Before
  Modal.call({ children: <Form /> });
  // After
  Modal.call({ title: 'Edit profile', children: <Form /> });
  Modal.call({ 'aria-label': 'Edit profile', children: <Form /> });
  ```

### Added

- `Combobox` and `MultiCombobox` take a `description` prop, shown below the field and announced with it.
- `Menu` takes a `disabled` prop that keeps it closed (and closes it if open) while its trigger stays focusable.
- `Tabs` takes optional `aria-label` and `aria-labelledby` props that name its tab list, to tell several tab sets apart on one page.
- `Modal` logs a warning in development when it has neither a `title` nor an `aria-label`, since screen readers would announce an unnamed dialog.
- `Checkbox` and `Switch` log a warning in development when they have no `label`, `aria-label` or `aria-labelledby`.
- `UIProvider` labels `copied`, `loading` and `charactersRemaining`, used by the new screen-reader announcements below; translate them like the other labels.
- `SplitButton`: a primary action joined to a chevron menu trigger offering secondary variants of that action, with shared variant, color, size and radius, a divider that fits every variant, and a menu that stays closed while `disabled` or `loading`.
- `Tooltip` takes a `hoverable` prop that keeps it open while the pointer moves onto it, so long content can be read with a screen magnifier; a hoverable tooltip captures the pointer and can block clicks on controls it covers.
- `unstyled` prop on `Badge`, `ContextMenu`, `Drawer`, `Highlight`, `Menu`, `MenuItem`, `Modal`, `ThemeToggle` and `Tooltip`: it strips the library's colours, borders, shadows, spacing, typography and animations and keeps layout, positioning and behaviour, so you can restyle them from scratch. `radius`, `color`, `variant` and `size` styling props are ignored while it is set.
- `panelClassName` prop on `Modal`, `Drawer`, `Menu`, `ContextMenu` and `Tooltip`, and `backdropClassName` on `Modal` and `Drawer`, to style the dialog panel, the menu panel or the tooltip bubble and the backdrop (`className` keeps styling the content, trigger or area as before). `Modal` and `Drawer` panels expose `data-state="open"`/`"closed"` for your own animations.
- `radius` prop on `Highlight` (default `sm`, the same rounding as before) and `MenuItem` (no rounding by default), and `markClassName` on `Highlight` to style each match.

### Changed

- `@floating-ui/react-dom`, `zustand`, `react-call` and `clsx` are no longer bundled into the library; they are installed as regular dependencies and shared with the consumer's own copies (nothing to install by hand).
- `MultiCombobox` search field now has the `combobox` role and a name that starts with the field label: tests that query it as `getByRole('textbox', { name: 'Search' })` should use `getByRole('combobox', { name: /Search/ })`.
- `Tooltip`: while a tooltip is visible, Escape only hides it and marks the event as handled (`defaultPrevented`), so a surrounding `Modal` or `Drawer` closes on the next Escape. Escape handlers that skip handled events do not run while a tooltip is visible.
- `Button` in its `loading` state adds the `loading` label ("Loading") to its accessible name: tests that query a loading button by its exact name, such as `getByRole('button', { name: 'Save' })`, should use `{ name: /^Save/ }`.
- `Menu`, `ContextMenu` and `SplitButton` menus opened inside a `Modal` or `Drawer` are rendered inside that dialog instead of `<body>`, and positioned with `position: fixed`: tests that look for the menu with `within(document.body)` still find it, but CSS that targets it as a direct child of `body` no longer matches. The open `Modal` and `Drawer` panels no longer set `scale`/`translate` (their closed-state animation is unchanged).

### Fixed

- `Menu`, `ContextMenu` and `SplitButton` menus inside a `Modal` or `Drawer` are reachable by screen readers that honour `aria-modal` (such as VoiceOver), and are no longer clipped by the panel.
- `Button`, `Modal`, `Menu`, `ContextMenu`, `SplitButton`, `Tooltip` and `Switch` honour `prefers-reduced-motion`: no scaling or sliding, only fades.
- `MultiCombobox` announces its selected values to screen readers, including those hidden behind the `+N` badge.
- `MultiCombobox` search field is exposed as a combobox named after the field label (for example "Fruits, Search") and shows a focus outline when it receives focus; the `Combobox` and `MultiCombobox` lists are named after the field label.
- The clear buttons of `Combobox` and `MultiCombobox` have a 24 px touch target; their look is unchanged.
- Importing the library no longer throws when the browser blocks site storage; the theme falls back to `system` and theme changes are not persisted.
- `Menu` and `ContextMenu` no longer let the keys they handle (arrows, Home, End, Escape, typeahead letters) reach shortcuts listening on `window` or `document`; Tab still does.
- `Toolbar` no longer moves focus out of an open `Menu`, `SplitButton` or `ContextMenu` placed inside it when ArrowLeft or ArrowRight is pressed.
- `Toolbar` leaves arrow keys, Home and End to range sliders, radio buttons and selects placed inside it.
- `ContextMenu` returns focus to the element focused before it opened, even after a second right-click while it was open.
- Long `Modal` and `Drawer` content with nothing focusable inside can be scrolled with the keyboard: the content area becomes a focusable region named after the dialog.
- `Modal` and `Drawer` return focus to the element that opened them even when a field inside uses `autoFocus`.
- The focus ring of `Input`, `Textarea`, `Select`, `Combobox`, `MultiCombobox`, `Checkbox`, `Switch`, `RadioOptions` and `CheckboxOptions` stays visible in Windows high-contrast (forced colors) mode.
- A `label` passed as a React node instead of a string now names its control in `Input`, `Textarea`, `Select`, `Combobox` and `MultiCombobox`, and names the `Combobox` and `MultiCombobox` lists.
- `CopyButton` announces "Copied" to screen readers after a successful copy.
- `CharacterCount` (and `Input` or `Textarea` with a character count) announces the remaining characters to screen readers when 10% are left and when the limit is reached, not on every keystroke.
- The required asterisk of `Checkbox`, `Switch` and `RadioOptions` is no longer read aloud; the native required state is announced instead.
- Option descriptions in `RadioOptions`, `CheckboxOptions` and the `Checkbox` card variant are read once, as a description, instead of also inside the option name.
- `IconButton` no longer renders a `div` inside its `button` (invalid HTML).

## [4.3.3] - 2026-10-29

### Changed

- `Menu` and `ContextMenu` items match the `Combobox` list: tighter padding, a blue background on the keyboard-active item (red for `danger` items), darker item text, and `MenuGroup` headings shown as written instead of in uppercase.

### Fixed

- Closing a `Menu`, `ContextMenu`, `Modal` or `Drawer` returns focus to the element that opened it without scrolling the page.
- Focusing an option of `RadioOptions` or `CheckboxOptions` no longer scrolls an outer scrolling container.

## [4.3.2] - 2026-10-24

### Fixed

- A `Menu` or `Tooltip` around an inline trigger no longer makes the line taller than the trigger itself.
- `Tooltip` no longer opens when its trigger is clicked or tapped: it shows on hover and on keyboard focus, and ignores touch.

## [4.3.1] - 2026-10-24

### Fixed

- `Modal` and `Drawer` keep their responsive widths when the app's own CSS utilities load after the library's stylesheet.

## [4.3.0] - 2026-10-23

### Added

- `useDismissGuard(guard, isEnabled)`, called from anywhere inside a `Modal` or `Drawer`, runs `guard` before Escape, a backdrop click or the close button closes the dialog; returning `false` keeps it open, for example to confirm before losing unsaved changes. Closing from code (`Modal.end`, `Drawer` through `isOpen`) skips the guard, and a `ConfirmModal` stacked on top keeps its own Cancel.

### Fixed

- Clicking the backdrop of a `Modal` or `Drawer` no longer moves focus to the page body, so a confirmation opened by the guard hands focus back inside the dialog.

## [4.2.2] - 2026-10-23

### Fixed

- Rendering a closed `Tooltip`, or an `IconButton` or `ThemeToggle` with a `tooltip`, on the server no longer throws because of a `document` access.

## [4.2.1] - 2026-10-23

### Fixed

- A `Button` with `loading` stays focusable: keyboard users no longer lose their place while it loads, and clicks are ignored until it finishes. It looks the same as before.
- `ConfirmModal` keeps focus on Confirm while `onConfirm` runs.

## [4.2.0] - 2026-10-23

### Added

- `Drawer`, a modal side panel controlled with `isOpen` and `onClose`, with `title`, `footer`, `side` (`right` or `left`), `size` (`sm`, `md`, `lg`), `dismissible`, `initialFocusRef` and `closeLabel`. The `DrawerSide` and `DrawerSize` types are exported.
- `Modal` accepts `height="fixed"` for a fixed height with its content scrolling inside (`ModalHeight` type).
- `Tabs` accept `orientation="vertical"` (`TabsOrientation` type).
- `Tabs` accept `keepMounted` to keep inactive panels in the DOM instead of unmounting them.
- A tab item accepts a `badge`, shown next to its title.
- While a `Modal` or `Drawer` locks the page scroll, the width freed by the hidden scrollbar is exposed as the `--scrollbar-compensation` CSS variable, so you can offset your own fixed, right-anchored elements.

### Changed

- Scroll containers (the `Drawer` body, auto-height `Modal` content, vertical `Tabs`, and the `Combobox` and `MultiCombobox` listboxes) use a thin scrollbar that follows the theme instead of the browser's default one.

### Fixed

- An open `Modal` or `Drawer` stops the page from scrolling behind it even when the app sets `overflow-y: scroll` on `html`.
- The page no longer shifts sideways when a `Modal` or `Drawer` opens or closes: the scroll lock pads the page by the width the scrollbar actually freed, and adds nothing on pages without a scrollbar or with a reserved gutter.
- The page scroll stays locked while a stacked dialog is open.
- `RadioOptions` with an `error` marks the group as invalid instead of each radio.

## [4.1.0] - 2026-10-19

### Added

- `Toolbar`, an accessible toolbar where arrow keys move focus between its controls.
- `UIProvider` sets default labels for everything below it with `labels` (`UILabels` type). Nested providers merge over their parent, and an explicit prop still wins. `ModalProvider` must sit inside `UIProvider` for modals to receive the labels.
- `UIProvider` accepts `announceFieldErrors={false}` for apps that announce errors themselves (an error summary, focus on the first invalid field): field errors are then no longer read as alerts, and stay linked to their field.
- `Checkbox` shows an `indeterminate` state.
- `IconButton` accepts a `tooltip`: `true` shows its `aria-label`, a position places that tooltip, and `{ position, content }` sets custom content (`IconButtonTooltip` type). A tooltip that repeats the `aria-label` does not describe the button, so screen readers do not read the name twice.
- `ThemeToggle` accepts a `tooltip`, like `IconButton`.
- `Input`, `Textarea` and `Select` accept a `description`, shown under the field and linked with `aria-describedby`.
- `Modal` accepts `initialFocusRef` to choose the element focused on open.
- `Modal` accepts `role="alertdialog"` for an alert that must be acknowledged; combine it with `dismissible={false}` (`ModalRole` type).
- `Tooltip` accepts `portalContainer` to choose where it renders, and `describeChild` to always (`true`) or never (`false`) describe its trigger.

### Changed

- `Tooltip` renders inside its trigger's closest landmark or dialog instead of `document.body`, so it stays inside a modal and passes axe's region rule.
- By default, `Tooltip` only describes its trigger when its text differs from the trigger's accessible name.

### Fixed

- `ThemeToggle` no longer crashes the WebKitGTK web process on Linux: its view transition is off there by default. Pass `isTransitionEnabled` to force it on or off.
- A `Modal` whose `ModalFooter` children change on every render, such as a render prop, no longer re-renders forever.

## [4.0.0] - 2026-09-19

### Breaking

- `Checkbox` and `Switch` no longer stretch to the full width of their container: they shrink to their content. Pass `fullWidth` where your layout relied on the full width.

  ```tsx
  // Before
  <Switch label="Notifications" />
  // After
  <Switch label="Notifications" fullWidth />
  ```

- `Combobox` no longer opens its list when the input receives focus, so tabbing through a form no longer opens every combobox on the way. It opens on typing, on ArrowDown or ArrowUp, and on click. There is no API change; update tests or flows that relied on focus to open it.
- `Tabs` default to an underlined look (`variant="line"`). Pass `variant="segmented"` to keep the previous pill-on-a-track look.

  ```tsx
  <Tabs items={items} variant="segmented" />
  ```

- Keyboard focus indicators changed: the active menu item and the active listbox option carry a 2px inner outline on top of their background, the tab panel and the `Combobox` clear buttons have an outline, and the focus ring of option cards, `Checkbox` and `Switch` shows on keyboard focus only, not on mouse click. Visual change only; update visual snapshots if you have them.

### Added

- `CheckboxOptions`, a card-style multi-select group, the counterpart of `RadioOptions` (`CheckboxOption` type).
- `Checkbox` accepts `variant="card"` to render a standalone checkbox as a selectable card, with its description inside the card.
- `MultiCombobox`, a searchable multi-select combobox. Cap the selection with `maxSelectedValues` and disable options with `isOptionDisabled` (`MultiComboboxOption` type).
- `Combobox` and `MultiCombobox` accept `aria-label` to name the field without a visible label.
- `ContextMenu` accepts `aria-label`.
- `Modal` accepts `aria-label` for modals without a title.
- `Tabs` animate the active marker between tabs, controlled with `animated` and turned off under `prefers-reduced-motion`.
- The `ChoiceOption` type, shared by `RadioOption` and `CheckboxOption`, and the `TabsVariant` type are exported.

### Changed

- Several colors are darker to meet WCAG contrast: low-contrast light-mode tokens, solid buttons in dark mode, the `warning` color, `Kbd` text in dark mode, danger `MenuItem` text, and the focus outline of neutral, success and warning buttons.

### Fixed

- `Combobox` supports the full keyboard pattern: ArrowDown and ArrowUp open the list on the first or last option, Alt+ArrowDown opens it without picking an option, Alt+ArrowUp closes it, Enter is not swallowed when nothing is active, and the clear button returns focus to the input. "No results" is announced from a status region, and `required` is exposed to assistive tech.
- `Menu` has an accessible name, opens with the arrow keys, supports typeahead, and Escape in a nested menu closes only that menu.
- With stacked modals, Escape and the focus trap apply to the topmost `Modal` only.
- `ConfirmModal` is announced as an alert dialog and focuses Cancel first.
- `Tooltip` closes on Escape, keeps the trigger's own `aria-describedby`, and announces temporary content.
- The `Tabs` list stays reachable with the keyboard when the active tab is disabled, and no longer points `aria-controls` at panels that are not rendered.
- The tab panel shows a focus outline.
- The required mark is no longer read as part of a field's label.
- Fields merge the `aria-describedby` you pass with their own error and description ids instead of replacing it, and `Input` and `Textarea` link their character count.
- `RadioOptions` no longer sets an invalid `aria-required` on its fieldset.
- The `Theme` and `TabsVariant` types are declared once in the bundled types, which avoids duplicate declaration errors.

## [3.2.0] - 2026-08-14

### Added

- `Avatar` shows a person's initial, or their picture with `src`, with `name`, `size`, `color`, `radius` and `unstyled`. The initial handles emoji and accented letters, and an avatar without a name is hidden from assistive tech.
- `Card`, a section container with an optional header (`title`, `description`, `actions`), `padding` and `headingLevel`. A card with a title is exposed as a region.
- `MenuGroup` groups menu items under a `label`; `wrapperClassName` styles the group element.
- `MenuItem` accepts `selected` to show a check mark on option rows, and `trailing` for content at the end of the row, such as a shortcut or a value.
- `MenuSeparator` draws a divider between groups of menu items.

## [3.1.0] - 2026-08-14

### Added

- `MenuItem` renders as a native link when you pass `href`.

## [3.0.1] - 2026-08-14

### Breaking

- `Modal`'s `footer` prop and the `ModalBody` component are removed, and `ModalFooter` no longer accepts `className`. Put a `<ModalFooter>` anywhere inside the modal's `children`, at any depth: it is pinned below the scrolling content, even when it is rendered by your own content component.

  ```tsx
  // Before
  Modal.call({
    title: 'Edit',
    footer: <Button onClick={save}>Save</Button>,
    children: <EditForm />,
  });

  // After: EditForm renders <ModalFooter><Button onClick={save}>Save</Button></ModalFooter>
  Modal.call({ title: 'Edit', children: <EditForm /> });
  ```

### Fixed

- A `ModalFooter` rendered inside a separate content component is pinned outside the scrolling body instead of scrolling with it.

## [3.0.0] - 2026-08-14

### Breaking

- `Button` and `IconButton` take an `unstyled` boolean instead of `variant="unstyled"`, and `ButtonVariant` no longer includes `'unstyled'`. An unstyled button cannot also receive `variant`, `color` or `radius`.

  ```tsx
  // Before
  <Button variant="unstyled">Open</Button>
  // After
  <Button unstyled>Open</Button>
  ```

- `ConfirmModal`'s `confirmColor` uses the `ButtonColor` names: `red` becomes `danger`, `blue` becomes `primary` (the default), `green` becomes `success`. `ConfirmModalColor` becomes `'primary' | 'danger' | 'success'`.

  ```tsx
  // Before
  ConfirmModal.call({ title: 'Delete?', confirmColor: 'red' });
  // After
  ConfirmModal.call({ title: 'Delete?', confirmColor: 'danger' });
  ```

- `RadioOptions` applies `className` to each option row instead of the legend.
- The `useClientOnly` hook is removed: use `useIsClient`, which returns the same value. The `useRunAfterAnimation` hook is removed with no replacement. `withClientOnly` is still exported.

  ```tsx
  // Before
  const isMounted = useClientOnly();
  // After
  const isMounted = useIsClient();
  ```

### Added

- `Badge` (`BadgeColor`, `BadgeSize`, `BadgeVariant` types).
- `CopyButton` copies a `value` and gives its render-prop children `copy` and `copied`; clipboard failures go to `onError`.
- `Highlight` highlights matching parts of a text; `splitIntoHighlightSegments` and the `HighlightSegment` type are exported for custom rendering.
- `Kbd` shows a keyboard key, with `size` and `radius`.
- `Menu`, `ContextMenu` and `MenuItem`. A context menu opened from the keyboard is anchored to the focused element.
- `Tooltip`, positioned with collision handling (`TooltipPosition` type).
- `ModalFooter` for content pinned below the scrolling body of a `Modal`. `ModalBody` was added with it and removed in 3.0.1.
- `Tabs` can be controlled with `value` and `onChange`.
- `ConfirmModal` reports a rejected `onConfirm` through `onError`.
- `Switch`, `Kbd`, `Tabs`, `CharacterCount` and `ThemeToggle` accept `unstyled`.
- The `warning` color for `Button` and `IconButton`.
- Hardcoded strings can be overridden: `closeLabel` on `Modal` and `ConfirmModal`, `clearLabel` on `Combobox`, and `getAriaLabel` on `ThemeToggle`.
- Every component's props type is exported (`ButtonProps`, `ModalProps`, `TabsProps`…).

### Changed

- `ThemeToggle`'s accessible name defaults to English ("Current theme: dark") instead of French ("Thème actuel: dark"). Pass `getAriaLabel` to localize it.

### Fixed

- The stored theme is applied as soon as the library loads, instead of when a `ThemeToggle` mounts, so pages without a toggle also get it.
- An unstyled `Button` no longer keeps any of the library's style classes.
- `Checkbox` applies its `radius` to the focus ring, and shows no required mark when it has no label.
- Fields show the required mark when their `label` is a React node.
- Fields use the `id` you pass as is.
- `IconButton` has the same height as `Button` at every size.
- A disabled option in `RadioOptions` stays disabled when the group is enabled.
- `Switch` has the same focus ring offset as the other controls.

## [2.1.1] - 2026-08-01

### Fixed

- `Modal` focuses its first focusable field on open instead of the dialog itself.

## [2.1.0] - 2026-07-21

### Added

- `Combobox`, a select with a search field that filters its options (`ComboboxOption` type).
- `Modal` accepts `dismissible={false}` to block closing with Escape, the backdrop or the close button.

## [2.0.0] - 2026-07-16

### Breaking

- `Button`'s `variant` describes the shape only (`solid`, `outline`, `ghost`, `subtle`), and the intent moves to a new `color` prop (`primary`, `neutral`, `danger`, `success`). `variant="primary"` becomes the default, `variant="secondary"` becomes `color="neutral"` and `variant="danger"` becomes `color="danger"`.

  ```tsx
  // Before
  <Button variant="secondary">Cancel</Button>
  <Button variant="danger">Delete</Button>
  // After
  <Button color="neutral">Cancel</Button>
  <Button color="danger">Delete</Button>
  ```

- `IconButton` uses the same `variant` and `color` props as `Button`. Its default is `variant="outline"` with `color="neutral"`, so an `IconButton` without `variant` gains a border: pass `variant="ghost"` to keep it borderless. `variant="default"` and `variant="danger"` are gone.

  ```tsx
  // Before
  <IconButton icon="i-tabler-trash" aria-label="Delete" variant="danger" />
  // After
  <IconButton icon="i-tabler-trash" aria-label="Delete" variant="ghost" color="danger" />
  ```

- Modals are opened with `Modal.call()` and `ConfirmModal.call()` instead of `useModalStore`. `useModalStore` and the `ModalConfig`, `BaseModalConfig`, `StandardModalConfig` and `ConfirmModalConfig` types are removed; `ModalSize` and `ConfirmModalColor` are exported from the components. Keep `<ModalProvider />` mounted once: it renders the modals. `ConfirmModal.call()` resolves to `true` when confirmed and `false` when cancelled, and rendering `<Modal isOpen onClose>` yourself is no longer supported.

  ```tsx
  // Before
  const { open, openConfirm } = useModalStore();
  open({ title: 'Details', children: <Details /> });
  openConfirm({ title: 'Delete?', confirmColor: 'red', onConfirm: remove });

  // After
  Modal.call({ title: 'Details', children: <Details /> });
  const isConfirmed = await ConfirmModal.call({ title: 'Delete?', confirmColor: 'red', onConfirm: remove });
  ```

- The theme helpers `applyTheme`, `getCurrentTheme`, `setCurrentTheme` and `followThemeState` are removed. Use `useThemeStore`, which holds `theme` and `setTheme`.

  ```tsx
  // Before
  setCurrentTheme('dark');
  const unsubscribe = followThemeState((theme) => render(theme));
  // After
  const { theme, setTheme } = useThemeStore();
  useThemeStore.getState().setTheme('dark');
  ```

### Added

- Every component accepts a `radius` (`none`, `sm`, `md`, `lg`, `xl`, `full`), and components with a clear styling layer accept an unstyled option to bring your own styles.
- `Button` and `IconButton` combine any shape with any color, such as an outlined danger button (`ButtonColor` and `ButtonVariant` types).
- `useDisableHotkeysWhileMounted` turns off global hotkeys while a component is mounted.
- The `ModalProps`, `ConfirmModalProps` and `ConfirmModalResponse` types are exported.

### Changed

- `Modal` has a new look: larger radius and shadow, a stronger backdrop blur, tighter header and footer spacing, and medium-weight titles.
- `ConfirmModal` shows an icon matching its `confirmColor`, and its Cancel button is outlined.
- `IconButton` has the same hover, press and disabled feedback as `Button`.

### Fixed

- `ConfirmModal` with `confirmColor="green"` renders a green Confirm button instead of a blue one.
- `Modal` is announced as a dialog labelled by its title, traps focus while open and gives focus back on close.
- `Tabs` follow the WAI-ARIA tabs pattern: arrow keys, Home and End move between tabs, only the active tab is in the Tab order, and tabs and panels are linked.
- `Input` and `Textarea` link their error to the field with `aria-invalid` and `aria-describedby`, like the other fields.
- A loading `Button` is announced as busy.
- A disabled `Button` no longer changes color or presses in on hover and click.

## [1.4.0] - 2026-05-01

### Added

- `RadioOptions`, a group of radio options.
- `ThemeToggle` accepts a `size` (`sm`, `md`, `lg`).

## [1.3.0] - 2026-04-20

### Added

- The theme helpers `getCurrentTheme`, `setCurrentTheme` and `followThemeState` read, change and follow the theme outside `ThemeToggle`.

### Changed

- `ThemeToggle` follows theme changes made elsewhere: from another toggle, another tab, or the system preference while on `system`.

## [1.2.3] - 2026-04-10

No user-visible changes.

## [1.2.2] - 2026-04-10

### Changed

- The props of `Button`, `IconButton`, `Input`, `Textarea`, `Select`, `Checkbox` and `Switch` include `ref`, so TypeScript accepts a ref on them.

## [1.2.1] - 2026-02-28

### Fixed

- `ThemeToggle` no longer fails with "localStorage is not defined" during server rendering.

## [1.2.0] - 2026-02-27

### Added

- `ThemeToggle` can play a fullscreen transition when the theme changes, with `isTransitionEnabled`, `transitionDuration` and `transitionEasing`.

## [1.1.6] - 2026-02-08

No user-visible changes.

## [1.1.5] - 2026-02-08

### Fixed

- `Modal` padding and height adapt better to small screens.

## [1.1.4] - 2026-02-08

### Added

- `Modal` and `ConfirmModal` accept a `footer` for custom footer content.

### Fixed

- `Modal` computes its height correctly.

## [1.1.3] - 2026-02-02

### Added

- `Checkbox` and `Switch` accept a `description`, shown under the label.

### Changed

- The `label` of `Input`, `Textarea`, `Select`, `Switch` and `Checkbox`, and their `description` where they have one, accept a React node as well as a string.

## [1.1.2] - 2026-02-02

### Fixed

- Every public component, hook, store, type and utility is exported from the main entry.

## [1.1.1] - 2026-02-02

### Changed

- The library ships its full prebuilt UnoCSS stylesheet again, reverting the on-demand styles of 1.1.0. Import `@minimalstuff/ui/style.css` for component styles and icons; it is required.

### Removed

- The `@minimalstuff/ui/uno-config` export.
- The `unocss` peer dependency.

## [1.1.0] - 2026-02-02

### Breaking

- `unocss` (^66.0.0) is a required peer dependency. Install it and configure UnoCSS to scan `node_modules/@minimalstuff/ui/dist/**/*.js`, or build on the library's `uno-config`.
- `import '@minimalstuff/ui/style.css'` no longer brings the component styles: without UnoCSS in your app scanning the library, components have no styles.

### Added

- `@minimalstuff/ui/uno-config` exports the library's UnoCSS config (presetWind4, presetIcons, presetWebFonts, `dark: 'class'`), to use as the base of your `uno.config.ts` so presets and tokens match.
- `Checkbox`, with a label and an optional error message.
- `Switch`, a toggle with a label and an optional error message.
- `Select`, a select dropdown (`SelectOption` type).
- `ModalProvider`, which renders the modals.
- `ConfirmModal`, a confirmation dialog built on `Modal`.
- `useModalStore` opens and closes modals by id.
- `useGlobalHotkeysStore` registers global keyboard shortcuts.
- `Button` accepts `loading`, which shows a loading state and disables the button.
- `IconButton` accepts `variant="subtle"`.
- `Input` and `Textarea` show a required mark (`*`) when `required` is set.

### Changed

- The library no longer ships prebuilt UnoCSS styles (about 30 to 50 kB): your app's UnoCSS build generates them. Include the library in your UnoCSS content (see the README).
- `@minimalstuff/ui/style.css` is optional and only holds the `Tabs` panel animation (about 0.2 kB). Import it if you use `Tabs` and want the animation.

## [1.0.0] - 2026-01-31

### Added

- First release of @minimalstuff/ui, a minimal React component library.
- Components: `Button`, `CharacterCount` (character count for text fields), `ClientOnly` (renders its children on the client only, safe for server rendering), `IconButton`, `Input` (with `BASE_INPUT_STYLES` for consistent styling), `Modal`, `Tabs` (`TabItem` type), `Textarea` and `ThemeToggle` (light and dark theme switcher).
- Hooks: `useClientOnly` and the `withClientOnly` HOC run logic or render only on the client, `useIsClient` tells whether the component is mounted on the client, and `useRunAfterAnimation` runs a callback once a CSS animation ends.
- Utilities and types: `applyTheme` applies the light or dark theme to the document, and the `Theme` type.

[Unreleased]: https://github.com/minimalstuff/ui/compare/6.4.1...HEAD
[6.4.1]: https://github.com/minimalstuff/ui/compare/6.4.0...6.4.1
[6.4.0]: https://github.com/minimalstuff/ui/compare/6.3.0...6.4.0
[6.3.0]: https://github.com/minimalstuff/ui/compare/6.2.2...6.3.0
[6.2.2]: https://github.com/minimalstuff/ui/compare/6.2.1...6.2.2
[6.2.1]: https://github.com/minimalstuff/ui/compare/6.2.0...6.2.1
[6.2.0]: https://github.com/minimalstuff/ui/compare/6.1.0...6.2.0
[6.1.0]: https://github.com/minimalstuff/ui/compare/6.0.0...6.1.0
[6.0.0]: https://github.com/minimalstuff/ui/compare/6.0.0-next.4...6.0.0
[6.0.0-next.4]: https://github.com/minimalstuff/ui/compare/6.0.0-next.3...6.0.0-next.4
[6.0.0-next.3]: https://github.com/minimalstuff/ui/compare/6.0.0-next.2...6.0.0-next.3
[6.0.0-next.2]: https://github.com/minimalstuff/ui/compare/6.0.0-next.1...6.0.0-next.2
[6.0.0-next.1]: https://github.com/minimalstuff/ui/compare/6.0.0-next.0...6.0.0-next.1
[6.0.0-next.0]: https://github.com/minimalstuff/ui/compare/5.10.0...6.0.0-next.0
[5.10.0]: https://github.com/minimalstuff/ui/compare/5.9.0...5.10.0
[5.9.0]: https://github.com/minimalstuff/ui/compare/5.8.0...5.9.0
[5.8.0]: https://github.com/minimalstuff/ui/compare/5.7.2...5.8.0
[5.7.2]: https://github.com/minimalstuff/ui/compare/5.7.1...5.7.2
[5.7.1]: https://github.com/minimalstuff/ui/compare/5.7.0...5.7.1
[5.7.0]: https://github.com/minimalstuff/ui/compare/5.6.1...5.7.0
[5.6.1]: https://github.com/minimalstuff/ui/compare/5.6.0...5.6.1
[5.6.0]: https://github.com/minimalstuff/ui/compare/5.5.0...5.6.0
[5.5.0]: https://github.com/minimalstuff/ui/compare/5.4.0...5.5.0
[5.4.0]: https://github.com/minimalstuff/ui/compare/5.3.0...5.4.0
[5.3.0]: https://github.com/minimalstuff/ui/compare/5.2.0...5.3.0
[5.2.0]: https://github.com/minimalstuff/ui/compare/5.1.0...5.2.0
[5.1.0]: https://github.com/minimalstuff/ui/compare/5.0.1...5.1.0
[5.0.1]: https://github.com/minimalstuff/ui/compare/5.0.0...5.0.1
[5.0.0]: https://github.com/minimalstuff/ui/compare/4.3.3...5.0.0
[4.3.3]: https://github.com/minimalstuff/ui/compare/4.3.2...4.3.3
[4.3.2]: https://github.com/minimalstuff/ui/compare/4.3.1...4.3.2
[4.3.1]: https://github.com/minimalstuff/ui/compare/4.3.0...4.3.1
[4.3.0]: https://github.com/minimalstuff/ui/compare/4.2.2...4.3.0
[4.2.2]: https://github.com/minimalstuff/ui/compare/4.2.1...4.2.2
[4.2.1]: https://github.com/minimalstuff/ui/compare/4.2.0...4.2.1
[4.2.0]: https://github.com/minimalstuff/ui/compare/4.1.0...4.2.0
[4.1.0]: https://github.com/minimalstuff/ui/compare/4.0.0...4.1.0
[4.0.0]: https://github.com/minimalstuff/ui/compare/3.2.0...4.0.0
[3.2.0]: https://github.com/minimalstuff/ui/compare/3.1.0...3.2.0
[3.1.0]: https://github.com/minimalstuff/ui/compare/3.0.1...3.1.0
[3.0.1]: https://github.com/minimalstuff/ui/compare/3.0.0...3.0.1
[3.0.0]: https://github.com/minimalstuff/ui/compare/2.1.1...3.0.0
[2.1.1]: https://github.com/minimalstuff/ui/compare/2.1.0...2.1.1
[2.1.0]: https://github.com/minimalstuff/ui/compare/2.0.0...2.1.0
[2.0.0]: https://github.com/minimalstuff/ui/compare/1.4.0...2.0.0
[1.4.0]: https://github.com/minimalstuff/ui/compare/1.3.0...1.4.0
[1.3.0]: https://github.com/minimalstuff/ui/compare/1.2.3...1.3.0
[1.2.3]: https://github.com/minimalstuff/ui/compare/1.2.2...1.2.3
[1.2.2]: https://github.com/minimalstuff/ui/compare/1.2.1...1.2.2
[1.2.1]: https://github.com/minimalstuff/ui/compare/1.2.0...1.2.1
[1.2.0]: https://github.com/minimalstuff/ui/compare/1.1.6...1.2.0
[1.1.6]: https://github.com/minimalstuff/ui/compare/1.1.5...1.1.6
[1.1.5]: https://github.com/minimalstuff/ui/compare/1.1.4...1.1.5
[1.1.4]: https://github.com/minimalstuff/ui/compare/1.1.3...1.1.4
[1.1.3]: https://github.com/minimalstuff/ui/compare/1.1.2...1.1.3
[1.1.2]: https://github.com/minimalstuff/ui/compare/1.1.1...1.1.2
[1.1.1]: https://github.com/minimalstuff/ui/compare/1.1.0...1.1.1
[1.1.0]: https://github.com/minimalstuff/ui/compare/1.0.0...1.1.0
[1.0.0]: https://github.com/minimalstuff/ui/releases/tag/1.0.0
