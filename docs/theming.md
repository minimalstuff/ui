# Theme the library

[README](../README.md)

A project gives `@minimalstuff/ui` its visual identity with CSS custom properties, called tokens, set in a stylesheet of its own. This page is the guide to writing that stylesheet and to the other ways of changing a component. The Theme tokens page of the docs site lists every token and component hook, with the slots that read them. To move an app from v5, see [migration_v6.md](migration_v6.md).

## How a theme is built

- Every value of style the library draws (colour, radius, border width, shadow, font, spacing, duration, icon) is read from a `--ms-*` token. The stock theme is the default value of each token.
- A colour or a shadow depends on the mode, so it has three forms. The sources `--ms-light-color-primary` and `--ms-dark-color-primary` are what a theme writes. The resolved token `--ms-color-primary` is what the components read: `style.css` points it at the light source on `:root` and at the dark source under the `dark` class of `<html>`.
- Every other token (radius, font, spacing, motion, effects, icons) has one form, `--ms-radius-md`.
- `style.css` declares all tokens under `:where()`, which has no specificity, so any declaration of your app wins whatever the load order.
- Component hooks (`--ms-modal-width`, `--ms-kbd-bg`...) are settings of one component. The library never declares them: a component reads `var(--ms-kbd-bg, <fallback>)`, so setting one on `:root` or on an element is enough.

### Write sources on `:root`, never resolved tokens

A resolved token set on `:root` (`:root { --ms-color-primary: #0f766e }`) has a higher specificity than the `dark` switch, so it applies to both modes. That is right when you want one colour in both modes, and wrong when you meant a light colour only. A theme writes the sources:

```css
:root {
	--ms-light-color-primary: #0f766e;
	--ms-dark-color-primary: #14b8a6;
}
```

Use resolved tokens only on a local element, see [Theme part of the page](#theme-part-of-the-page).

## Load order

```tsx
import '@minimalstuff/ui/style.css';
import '@minimalstuff/ui/derive.css';
import './app.css';
```

- `style.css` first, your stylesheet last. Your classes then beat the library's base styles, because the library's class names no longer overlap with yours.
- `derive.css` is optional and goes between the two. It does not depend on the order relative to `style.css`, and a theme on `:root` always beats it.
- Do not name your own classes or variables `ms-*` or `--ms-*`: the library may add some in any release. The logical margin utilities of UnoCSS and Tailwind (`ms-2`, `ms-auto`) are fine, the library never defines them.
- A bundler that puts your stylesheet before the library's brings back the v5 problem: your classes lose to the library's.

### With Tailwind v4 or UnoCSS layers

Tailwind v4 (and UnoCSS with `outputToCssLayers`) emit utilities in a native CSS layer. `style.css` has none, and its reset (`margin: 0; padding: 0`) is unlayered, so it beats `p-4` or `mt-8` whatever the import order. Import the library into a layer of its own, declared before `components` and `utilities`, and remove the JavaScript imports of `style.css` and `derive.css`:

```css
@layer theme, base, minimalstuff, components, utilities;
@import 'tailwindcss';
@import '@minimalstuff/ui/style.css' layer(minimalstuff);
@import '@minimalstuff/ui/derive.css' layer(minimalstuff);
@import './app.css';
```

- Checked with a Tailwind v4 build in Chromium: without the layer `mt-8` computes to `0px`, with it `32px`. The `@property` and `@supports` blocks of `style.css` keep working inside the layer.
- The reset comes after Tailwind's preflight (`base`), so it wins over it: set the page font on `body`.
- Tokens are declared under `:where()`, so your theme in `app.css` still wins, layered or not.
- UnoCSS without `outputToCssLayers` (the default) emits unlayered CSS: the load order above is enough.

## The base colours

A theme provides 37 base colours, each in a light and a dark source. A base you leave out keeps its stock value. The colours derived from the bases (states, tints, text colours) are computed by [`derive.css`](#derivecss) or set by hand.

| Base | Stock light | Stock dark | Used for |
| --- | --- | --- | --- |
| `primary` | blue-600 | blue-600 | Solid primary fill. |
| `on-primary` | white | white | Text, icons and pressed ring placed on the solid primary fill. |
| `neutral` | gray-200 | gray-600 | Solid neutral fill. |
| `neutral-strong` | gray-500 | gray-600 | Medium neutral fill, the off Switch track: keeps 3:1 against the thumb. |
| `on-neutral` | gray-900 | gray-100 | Text, icons and pressed ring placed on the solid neutral fill. |
| `info` | blue-600 | blue-600 | Solid info fill. |
| `on-info` | white | white | Text, icons and pressed ring placed on the solid info fill. |
| `danger` | red-600 | red-600 | Solid danger fill. |
| `on-danger` | white | white | Text, icons and pressed ring placed on the solid danger fill. |
| `success` | green-700 | green-700 | Solid success fill. |
| `on-success` | white | white | Text, icons and pressed ring placed on the solid success fill. |
| `warning` | yellow-700 | yellow-700 | Solid warning fill. |
| `on-warning` | white | white | Text, icons and pressed ring placed on the solid warning fill. |
| `surface` | white | gray-800 | Controls, cards, checkboxes and option cards. |
| `surface-overlay` | white | gray-900 | Modal, drawer, bottom sheet, side panel, menus, popovers, listbox and toasts. |
| `surface-inverse` | gray-900 | gray-100 | Tooltip fill. |
| `on-surface-inverse` | white | gray-900 | Tooltip text. |
| `ink` | gray-900 | gray-100 | Main text, headings and field values. |
| `border` | gray-200 | gray-700 | Surface, card and tab borders. |
| `focus` | blue-500 | blue-500 | Focus rings and outlines, active option outline. |
| `selected` | blue-600 | blue-500 | Checked box, active switch, radio dot, option card border and tab indicator. |
| `on-selected` | white | white | Check mark, dash and switch thumb. |
| `highlight` | yellow-200 | yellow-800 | Highlight fill. |
| `on-highlight` | yellow-900 | yellow-100 | Highlight text. |
| `avatar-1` | blue-700 | blue-600 | Fill of the automatic avatar colour 1 (blue). |
| `on-avatar-1` | white | white | Initial on the automatic avatar colour 1. |
| `avatar-2` | amber-300 | amber-300 | Fill of the automatic avatar colour 2 (amber). |
| `on-avatar-2` | amber-950 | amber-950 | Initial on the automatic avatar colour 2. |
| `avatar-3` | emerald-700 | emerald-700 | Fill of the automatic avatar colour 3 (emerald). |
| `on-avatar-3` | white | white | Initial on the automatic avatar colour 3. |
| `avatar-4` | pink-300 | pink-300 | Fill of the automatic avatar colour 4 (pink). |
| `on-avatar-4` | pink-950 | pink-950 | Initial on the automatic avatar colour 4. |
| `avatar-5` | violet-700 | violet-600 | Fill of the automatic avatar colour 5 (violet). |
| `on-avatar-5` | white | white | Initial on the automatic avatar colour 5. |
| `avatar-6` | cyan-300 | cyan-300 | Fill of the automatic avatar colour 6 (cyan). |
| `on-avatar-6` | cyan-950 | cyan-950 | Initial on the automatic avatar colour 6. |
| `backdrop` | black at 60% | black at 60% | Veil behind modal, drawer and bottom sheet. |

The name of the source is `--ms-light-color-<base>` and `--ms-dark-color-<base>`. `primary`, `info` and `selected` are three bases that happen to share a colour: a rebrand sets all of those it wants to change.

### A minimal theme

```css
:root {
	--ms-light-color-primary: #0f766e;
	--ms-dark-color-primary: #14b8a6;
	--ms-light-color-on-primary: #ffffff;
	--ms-dark-color-on-primary: #042f2e;
	--ms-light-color-info: #0f766e;
	--ms-dark-color-info: #14b8a6;
	--ms-light-color-on-info: #ffffff;
	--ms-dark-color-on-info: #042f2e;
	--ms-light-color-selected: #0f766e;
	--ms-dark-color-selected: #14b8a6;
	--ms-light-color-focus: #0d9488;
	--ms-dark-color-focus: #2dd4bf;
	--ms-light-color-surface: #fbfaf7;
	--ms-dark-color-surface: #1c1b1a;
	--ms-light-color-surface-overlay: #ffffff;
	--ms-dark-color-surface-overlay: #262524;
}
```

Load `derive.css` with it, or the hover, pressed and tint colours stay blue.

### A fuller theme

The other tokens, set on `:root` as well:

```css
:root {
	--ms-radius-md: 0.5rem;
	--ms-radius-control: var(--ms-radius-lg);
	--ms-radius-dialog: 1rem;
	--ms-border-width: 1px;
	--ms-light-shadow-floating: 0 8px 24px -8px rgb(0 0 0 / 0.25);
	--ms-dark-shadow-floating: 0 8px 24px -8px rgb(0 0 0 / 0.6);
	--ms-font-family: 'Inter', system-ui, sans-serif;
	--ms-heading-font-weight: var(--ms-font-weight-semibold);
	--ms-spacing: 0.3rem;
	--ms-duration-normal: 300ms;
	--ms-enter-scale: 0.9;
	--ms-disabled-opacity: 0.45;
	--ms-icon-close: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='black' d='M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'/%3E%3C/svg%3E");
}
```

- **Radius**: `--ms-radius-sm`, `-md`, `-lg` and `-xl` are the scale read by the `radius` prop (`radius="md"` reads `--ms-radius-md`). The families are what a component reads when it has no `radius` prop: each points at a step or a constant.

  | Family | Stock | Components |
  | --- | --- | --- |
  | `--ms-radius-control` | md | Button, IconButton, SplitButton, CopyButton, Input, Textarea, Select, Combobox, MultiCombobox |
  | `--ms-radius-selector` | sm | Checkbox, CheckboxOptions and MultiCombobox boxes, Kbd |
  | `--ms-radius-item` | none | Menu items, listbox options |
  | `--ms-radius-floating` | md | Menu, Popover, listbox, Tooltip |
  | `--ms-radius-panel` | lg | Card, Alert, Notice, toasts, option cards |
  | `--ms-radius-dialog` | xl | Modal, BottomSheet |
  | `--ms-radius-tag` | md | Badge, Tabs, Chip, SegmentedControl |
  | `--ms-radius-mark` | sm | Highlight |
  | `--ms-radius-pill` | full | Avatar, TabBar and NavRail items, chips, radio dot, Switch |
  | `--ms-radius-edge` | none | Drawer, SidePanel |

- **Borders and focus**: `--ms-border-width`, `--ms-border-width-thick` (checkboxes, radios, selected option card), `--ms-focus-width` and `--ms-focus-offset-width`.
- **Shadows**: `--ms-shadow-raised` (switch thumb), `--ms-shadow-floating` (menus, popovers, toasts, tooltip) and `--ms-shadow-dialog`. Each has `--ms-light-shadow-*` and `--ms-dark-shadow-*` sources, and each source holds the whole shadow.
- **Typography**: `--ms-font-family` (`inherit` by default), `--ms-font-size-xs` to `-xl`, `--ms-line-height-xs` to `-xl` and `-relaxed`, `--ms-font-weight-medium` and `-semibold`, `--ms-letter-spacing-tight`, and the title tokens `--ms-heading-font-family`, `-font-weight`, `-font-size`, `-line-height` and `-letter-spacing`.
- **Density**: `--ms-spacing` (0.25rem) is the unit of every internal padding, gap and margin and of sizes written in steps. Doubling it enlarges the components. `--ms-control-min-height` sets a minimum height for controls (touch targets, see the README).
- **Motion**: `--ms-duration-instant`, `-fast`, `-normal` and `-slow`, `--ms-ease-out`, `--ms-ease-in-out`, `--ms-enter-scale` and `--ms-enter-offset`. Exits follow these durations, see [Limits](#limits). `prefers-reduced-motion` stays handled by the library.
- **Effects**: `--ms-backdrop-filter` (veil of dialogs), `--ms-floating-backdrop-filter` (menus and popovers), `--ms-disabled-opacity`, `--ms-divider-opacity` (SplitButton divider) and `--ms-press-scale` (pressed button).
- **Icons**: `--ms-icon-close`, `-loading`, `-check`, `-search`, `-chevron-left`, `-chevron-right`, `-chevron-down`, `-copy`, `-expand`, `-collapse`, `-help`, `-info`, `-success`, `-warning`, `-danger`, `-checkbox-check`, `-checkbox-indeterminate`, `-select-chevron`, `-loading-dots`, `-theme-light`, `-theme-dark` and `-theme-system`. Each is a whole image, `url("data:image/svg+xml,...")` or `url("/icons/close.svg")`, drawn as a mask in the text colour: only the shape (the alpha channel) of the image counts, its own colours are ignored. An icon token changes that icon in every component that draws it.

## derive.css

`derive.css` recomputes the derived colours of each mode from your base colours, so a theme that sets only bases gets matching states. With the stock bases the result is the stock look. It recomputes, per group:

| Group | Recomputed tokens |
| --- | --- |
| `primary`, `info`, `danger`, `success`, `warning` | `<tone>-hover`, `-active`, `-ink`, `-border`, `-soft`, `-soft-hover`, `-soft-active` (`danger` also `focus-invalid`) |
| `neutral` | `neutral-hover`, `-active`, `-soft`, `-soft-hover`, `-soft-active`, `on-neutral-active` |
| `ink` | `ink-muted`, `ink-subtle`, `neutral-ink` |
| `border` | `border-strong`, `border-overlay`, `scrollbar`, `scrollbar-hover`, `neutral-border` |
| `selected` | `selected-ink`, `selected-soft`, `item-active` |
| `surface` | `focus-offset` |

Every token above is a `--ms-color-<name>` (resolved) with a light and a dark source.

### What it does not do

- **Browsers**: it needs relative colour syntax with `calc()`: Chrome 119, Safari 18, Firefox 128. Older browsers keep the stock derived colours, whatever your bases are.
- **Text on fills**: the `on-*` colours are bases and are never computed, except `on-neutral-active`. A bright base needs an `on-*` of your own, or its text will not be readable.
- **Contrast**: tone text (`<tone>-ink`) is checked at 4.5:1 on white and on a cream surface, except at the stock hue, where it equals the stock ink (4.39:1 at worst, like the stock theme).
- **Black and white bases**: a pure black or pure white base has no visible hover in one direction (a black base cannot get darker).
- **Colour space**: bases are assumed to be sRGB colours.
- **Order**: a derived token you set by hand on `:root` wins over `derive.css`. Under a `data-ms-theme` scope the group overrides it again.
- **Surface**: a local `surface` group only recomputes `focus-offset`. The light tints of the tones are mixed into the surface, but only a tone group recomputes them.

## Theme part of the page

A resolved token set on an element applies to that element and its descendants, in both modes.

```css
.promo {
	--ms-color-primary: #7c3aed;
	--ms-color-on-primary: #ffffff;
}

.dark .promo {
	--ms-color-primary: #a78bfa;
	--ms-color-on-primary: #1e1b4b;
}
```

- Set the **resolved** token (`--ms-color-primary`). A source set on a descendant has no effect: the choice between light and dark is made on `<html>`.
- **With `derive.css`**, add `data-ms-theme` so the colours derived from the token follow. It takes a space separated list of groups (`primary`, `neutral`, `info`, `danger`, `success`, `warning`, `ink`, `border`, `surface`, `selected`, typed `UIThemeGroup`). Only the derived tokens of the named groups are recomputed there, so a local `primary` does not touch the `danger` colours your theme set by hand.

  ```html
  <section class="promo" data-ms-theme="primary">…</section>
  ```

- **Without `derive.css`**, or for a group not named in `data-ms-theme`, the derived tokens keep the values of the page. Set them on the element yourself. For a tone these are `--ms-color-<tone>-hover`, `-active`, `-ink`, `-border`, `-soft`, `-soft-hover` and `-soft-active`.
- A state of a component (hover, pressed, disabled) is a token: override `--ms-color-primary-hover` on the element. A `hover:` class of yours loses to the library's state rules, because those have a higher specificity.

### What the library portals out of your element

A token set on an element does not reach content that the library renders somewhere else, unless that place is inside your element.

| Component | Rendered in |
| --- | --- |
| `Modal`, `ConfirmModal` (called with `.call`), `Drawer`, `BottomSheet`, `Toaster` | `document.body` |
| `Menu`, `ContextMenu`, `Popover`, the menu of `SplitButton` | the closest `dialog`, `[role=dialog]` or `[role=alertdialog]` ancestor of the trigger, else `document.body` |
| `Tooltip` | the element of the `portalContainer` prop; else the closest landmark (`main`, `nav`, `aside`, `header`, `footer`, a labelled `form` or `section`, a landmark role) or dialog ancestor of the trigger, else `document.body` |

To theme these, set the tokens where the content lands (`:root`, or the dialog), or on the portaled element through its class prop (`panelClassName` on a `Modal`, for instance).

## Component hooks

A hook is a token for one component. Set it on `:root` to change every instance, or on an element (or a panel through its class prop) to change some:

```css
.wide-dialog {
	--ms-modal-width: fit-content;
	--ms-modal-max-width-md: 90vw;
}
```

```tsx
<Modal panelClassName="wide-dialog" size="md" … />
```

- **Dialogs** (`Modal`, `ConfirmModal`, `Drawer`, `BottomSheet`, `SidePanel`): `--ms-dialog-bg`, `--ms-dialog-border-width`, `--ms-dialog-border-color`, `--ms-dialog-padding-x`, `--ms-dialog-padding-top`, `--ms-dialog-padding-bottom`, `--ms-dialog-content-color`, `--ms-dialog-footer-padding-x`, `--ms-dialog-footer-padding-y`, `--ms-dialog-footer-border-color`.
- **Modal and ConfirmModal**: `--ms-modal-width`, `--ms-modal-max-width-sm`, `-md`, `-lg` and `-xl`, `--ms-modal-max-height`. Set one width per size, never a single max width on `:root`.
- **SidePanel**: `--ms-side-panel-width-sm`, `-md` and `-lg` (360px, 420px and 520px by default, never wider than the container). Set one width per size, for example `--ms-side-panel-width-sm: 300px` for a narrow search panel.
- **Floating surfaces** (`Menu`, `ContextMenu`, `Popover`, `Combobox`, `MultiCombobox`, and the toasts for the background): `--ms-floating-bg`, `--ms-floating-border-color`.
- **Badge**: `--ms-badge-bg`, `--ms-badge-color`, `--ms-badge-border-color` (in place of the colours of its `color` and `variant`).
- **NavRail**: `--ms-nav-rail-width` (a left safe area wider than the rail padding is added to it), `--ms-nav-rail-bg`, `--ms-nav-rail-backdrop-filter` (a whole value such as `blur(12px)`, `none` by default), `--ms-nav-rail-border-color`, `--ms-nav-rail-active-color` and `--ms-nav-rail-active-pill-bg` (current link or expanded button).
- **TabBar**: `--ms-tab-bar-bg`, `--ms-tab-bar-backdrop-filter` (a whole value such as `blur(12px)`, `none` by default), `--ms-tab-bar-border-color`, `--ms-tab-bar-active-color` and `--ms-tab-bar-active-pill-bg` (current link or expanded button).
- **Tabs**: `--ms-tabs-active-color` (active tab, text and icon), `--ms-tabs-idle-color` (inactive tabs), `--ms-tabs-indicator-color` (underline of the `line` variant), `--ms-tabs-min-height` (the larger of it and `--ms-control-min-height` wins).
- **Card**: `--ms-card-bg`, `--ms-card-border-color`, `--ms-card-backdrop-filter`.
- **Notice**: `--ms-notice-color` (the icon and the outline, the ink of the tone by default), `--ms-notice-border-color`, `--ms-notice-bg`, `--ms-notice-backdrop-filter`.
- **Kbd**: `--ms-kbd-bg`, `--ms-kbd-color`, `--ms-kbd-border-color`, `--ms-kbd-border-width`, `--ms-kbd-font-size`, `--ms-kbd-font-weight`, `--ms-kbd-radius`, `--ms-kbd-text-transform`, `--ms-kbd-font-family`.
- **Buttons**: `--ms-button-font-weight`, `--ms-control-min-height`, `--ms-split-button-quiet-divider-opacity`.
- **ThemeToggle**: `--ms-theme-toggle-light-color`, `--ms-theme-toggle-dark-color`, `--ms-theme-toggle-system-color`.
- **Toasts and sheets**: `--ms-toast-offset-top`, `--ms-toast-offset-bottom`, `--ms-toast-timer-opacity`, `--ms-sheet-height`.

The library also sets a few variables from JavaScript (`--ms-keyboard-inset`, `--ms-floating-max-height`, `--ms-sheet-drag-height`, `--ms-sheet-drag-offset`, `--ms-scrollbar-compensation`). Read them if you need to, do not set them.

## Slots

Every styled element carries `data-ms-slot`, so CSS can target it:

```css
[data-ms-slot='modal-panel'] {
	max-height: 70svh;
}

[data-ms-slot='tabs-tab'] {
	text-transform: uppercase;
}
```

- A slot selector has the specificity of a class, so it wins over the library by the load order of your stylesheet. It loses to the library's state rules (hover, pressed): override the state token instead.
- The root of a component is named after it (`button`, `modal`), a part is `<component>-<part>` (`modal-panel`, `tabs-list`, `input-field`). An element that is a part of a parent carries the part name (`modal-close`, not `icon-button`).
- A label that ends with an ellipsis can wrap instead, for example in `TabBar` and `NavRail` items:

  ```css
  [data-ms-slot='tab-bar-item-label'] {
  	white-space: normal;
  	text-overflow: clip;
  	overflow-wrap: anywhere;
  }
  ```

- The attribute stays when the component is `unstyled`. Slot names are public API: renaming one is a breaking change.
- The main parts of each component also have a class prop (`panelClassName`, `headerClassName`, `footerClassName`...), which UIProvider can set.

## Set default props with `UIProvider`

`components` gives the default props of a component type, keyed by the exported component name:

```tsx
import { UIProvider, type UIComponentDefaults } from '@minimalstuff/ui';

const UI_COMPONENTS = {
	Button: { size: 'sm' },
	Tabs: { tabListClassName: 'scrollable-tabs' },
	Modal: { phoneLayout: 'sheet' },
} as const satisfies UIComponentDefaults;

export function Root() {
	return (
		<UIProvider components={UI_COMPONENTS}>
			<App />
			<ModalProvider />
		</UIProvider>
	);
}
```

- **What it accepts**: the appearance and layout props of each component (`variant`, `color`, `size`, `radius`, `unstyled`, `className`, every `*ClassName`, `Modal.size`, `Modal.phoneLayout`, `Toaster.position`, `menuAlign`...). Never content, state, handlers, identity, ARIA or labels (labels have their own prop). Each component exports its type, `ButtonDefaults`, `ModalDefaults`..., and `UIComponentDefaults` gathers them. Every value is a primitive: a string, a number or a boolean.
- **Merge order**: a defined prop of the instance, then the nearest provider, then the parent providers, then the default of the component. `undefined` never wins. Class props are concatenated, parent first, then child, then instance; every other prop is replaced.
- **Classes do not beat each other**: `px-6` from the provider and `px-2` on the instance both apply, and your stylesheet's rule order decides. For that case use a token or `unstyled`.
- `unstyled` from the provider is cancelled by `unstyled={false}` on the instance.
- **Compositions inside a component do not read it.** The close button of a `Modal`, the buttons of `ConfirmModal` and the halves of `SplitButton` follow the entry of their parent (`Modal: { closeButtonClassName }`, `ConfirmModal: { confirmButtonClassName }`), not the `IconButton` or `Button` entry. A `Button` you put in a `Toolbar` or a `MenuItem` you put in a `Menu` is yours and reads its own entry.
- **`Modal.call` and `ConfirmModal.call`** are covered when `ModalProvider` is mounted inside `UIProvider`. The options of `call` are props of the instance.
- **Where to declare it**: the provider compares the object by content, so an object written inline does not re-render everything on each render. Declaring it outside the component keeps it typed once and avoids the comparison. Do not drive state that changes often through it (a value that follows the pointer or a timer): every component of an entry's type below the provider renders again at each change.

### Style a link as a button

`buttonClassName(options)` returns the classes a `Button` would get. It ignores the provider. `useButtonClassName(options)` is the same with the `Button` defaults applied:

```tsx
import { useButtonClassName } from '@minimalstuff/ui';

export function HelpLink() {
	const className = useButtonClassName({ variant: 'outline' });
	return (
		<a className={className} href="/help">
			Help
		</a>
	);
}
```

For a link that marks the current page, add `pressed` and `aria-current="page"`, not `aria-pressed`.

## A dark-only app

An app that is always dark sets the class by hand and writes only the dark sources:

```html
<html lang="en" class="dark">
```

```css
:root {
	--ms-dark-color-primary: #a597ff;
	--ms-dark-color-on-primary: #17131d;
	--ms-dark-color-surface: #1b1826;
	--ms-dark-color-surface-overlay: #1b1826;
}
```

Call neither `startThemeSync()` nor `THEME_INIT_SCRIPT`, and do not render `ThemeToggle`. The light sources are never read, so leave them alone.

## Limits

- **Focus**: keep `--ms-focus-width` at 2px or more. A thinner ring or outline fails the visible focus requirement of WCAG 2.2.
- **Borders and disabled state**: keep `--ms-border-width` between 1px and 2px, and `--ms-border-width-thick` at or above it. Keep `--ms-disabled-opacity` between 0.4 and 0.7: lower and a disabled control disappears, higher and it looks enabled.
- **Exits follow the stylesheet**: a dialog, menu, popover, tooltip or toast stays mounted until its exit transition or animation ends, with a safety timer read from the computed style. An infinite animation on a panel never ends by itself and keeps its transition from finishing the exit: the unmount waits for the safety timer, the duration of one iteration of that animation plus 50 ms. For `Modal` and `ConfirmModal` called with `.call`, an exit longer than 10 seconds is cut at 10 seconds.
- **Exits are inert**: while it fades out, a dialog, menu or popover cannot be focused or clicked.
- **Portaled surfaces** do not see tokens scoped on an element that does not contain them, see [Theme part of the page](#what-the-library-portals-out-of-your-element).
- **`--ms-modal-width: fit-content`** sizes one dialog to its content, up to the max width of its size. Set it on the panel, not on `:root`. The `full` size ignores it.
- **`unstyled` Modal** drops the look but keeps its open and close animation and its reduced-motion handling. That is behaviour, not style.
- **iOS**: the on-screen keyboard can cover the footer of a full-screen `Modal`.
- **`derive.css`**: see [What it does not do](#what-it-does-not-do).
