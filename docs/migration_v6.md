# Migrate an app from v5 to v6

[README](../README.md)

This page is a procedure for moving an app that uses `@minimalstuff/ui` 5.x to 6.0, written so that a person or an agent can follow it one step at a time. Each step says what to search for and what to write. The new theme system is described in [theming.md](theming.md).

What breaks, in short: the library no longer reads the generic variables an app could redefine (`--colors-blue-600`, `--radius-md`...), all its classes now start with `ms-`, and dark mode no longer uses `dark:` classes. A few default colours changed.

## Checklist

1. [Install v6 and order the stylesheets.](#1-install-and-order-the-stylesheets)
2. [Call `startThemeSync()` and drop deep imports.](#2-theme-sync-and-imports)
3. [Find the variables your app redefined to restyle the library.](#3-move-the-variables)
4. [Write the theme stylesheet with `--ms-light-*` and `--ms-dark-*` sources.](#4-write-the-theme)
5. [Load `derive.css`, or set the derived colours by hand.](#5-derived-colours)
6. [Fix the selectors and classes that target library classes.](#6-the-ms-prefix-and-your-classes)
7. [Re-check your `dark:` overrides.](#7-dark-overrides-now-win)
8. [Move state overrides (`hover:`...) to tokens.](#8-component-states)
9. [Apply the renamed variable, classes and changed props.](#9-renamed-and-changed)
10. [Update the tests that waited for exits or asserted class names.](#10-exits-and-tests)
11. [Read the changes of default rendering.](#11-changes-of-default-rendering)
12. [Check light, dark and the server render.](#12-check-the-result)
13. [Remove the `!important` overrides you no longer need.](#13-remove-important-overrides)

## 1. Install and order the stylesheets

Install the v6 release, then load the stylesheets in this order:

```tsx
import '@minimalstuff/ui/style.css';
import '@minimalstuff/ui/derive.css';
import './app.css';
```

- Your own stylesheet must come last. In v6 your classes beat the library's base styles only if they load after `style.css`. Check the order your bundler really produces (the order of the `<link>` tags or of the CSS chunks in the built page), not only the order of your `import` lines.
- `derive.css` is optional, see [step 5](#5-derived-colours). Skip the import if you keep the stock colours.

## 2. Theme sync and imports

- Importing the library no longer applies the stored theme. Call `startThemeSync()` once in the client entry, before the first render. See [Dark mode](../README.md#dark-mode) for the entry of each framework. Keep `THEME_INIT_SCRIPT` in `<head>`.
- Deep imports of `@minimalstuff/ui/dist/minimalstuff-ui.js` no longer work. Search for them and import from `@minimalstuff/ui`:

  ```bash
  rg "@minimalstuff/ui/dist"
  ```

## 3. Move the variables

Find what your app sets to restyle the library:

```bash
rg -n -e '--colors-' -e '--radius-' -e '--spacing' -e '--text-' -e '--fontWeight-' -e '--ease-' -e '--container-' -e '--default-' -e '--font-' -e '--scrollbar-compensation'
```

Some of these names may be your own UnoCSS or Tailwind theme variables, which your app still defines for its own utilities. Only the ones you set on purpose to change the library need to move. The library no longer declares or reads any of them.

### Colours

Each colour is now a role, with a light and a dark source. In the table, a name `R` stands for the two sources `--ms-light-color-R` and `--ms-dark-color-R`. A name with `*` is a derived colour: [`derive.css`](#5-derived-colours) computes it from the bases, or you set it by hand. The other names are base colours. "Light" and "dark" say in which mode the v5 variable was read.

In v5 one variable served many roles in both modes. In v6 each role is its own source, so a rebrand lists every role it wants to change. For example, `--colors-blue-600` set to teal in v5 changed the primary button, the checked boxes and the info alert at once. In v6 these are `primary`, `selected` and `info`, three bases to set.

**White, black and the grays**

| v5 variable | Roles in v5 | v6 |
| --- | --- | --- |
| `--colors-white` | text on solid tone fills, pressed ring | `on-primary`, `on-neutral`, `on-danger`, `on-success`, `on-warning`, `on-info` |
| | check mark, dash, Switch thumb | `on-selected` |
| | Tooltip text (light) | `on-surface-inverse` |
| | field, checkbox, Card background (light) | `surface` |
| | menu, popover, modal, drawer background (light) | `surface-overlay` |
| | focus ring offset (light) | `focus-offset`* |
| | SplitButton divider on a solid button | `on-<tone>` at `--ms-divider-opacity` |
| `--colors-black` | veil of modal, drawer, bottom sheet | `backdrop` |
| `--colors-gray-50` | hover of menu items and options (light), neutral outline hover (light), option card background (light) | `neutral-soft`* |
| `--colors-gray-100` | Kbd, neutral ghost hover, neutral subtle fill, segmented Tabs fill (light) | `neutral-soft`* |
| | neutral outline press (light) | `neutral-soft-hover`* |
| | overlay border: menu, popover, modal footer (light) | `border-overlay`* |
| | titles, field values, menu item text (dark) | `ink` |
| | Tooltip fill (dark) | `surface-inverse` |
| | text of a solid neutral button (dark) | `on-neutral` |
| `--colors-gray-200` | surface, Card, Tabs border (light) | `border` |
| | Kbd border (light) | `border` |
| | solid neutral button fill, Switch track off (light) | `neutral` |
| | MultiCombobox chip (light) | `neutral-soft`* |
| | neutral ghost press, subtle hover (light) | `neutral-soft-hover`* |
| `--colors-gray-300` | solid neutral hover (light) | `neutral-hover`* |
| | neutral subtle press (light) | `neutral-soft-active`* |
| | control border, option card hover border, BottomSheet handle (light) | `border-strong`* |
| | neutral outline border (light) | `neutral-border`* |
| | scrollbar thumb (light) | `scrollbar`* |
| | labels, neutral button text, option labels, AppBar text, Kbd text (dark) | `ink-muted`* (`neutral-ink`* for buttons) |
| `--colors-gray-400` | solid neutral press and pressed fill (light) | `neutral-active`* |
| | scrollbar thumb on hover (light) | `scrollbar-hover`* |
| | SplitButton divider of a neutral solid button (light) | `on-neutral` at `--ms-divider-opacity` |
| | placeholders, descriptions, modal text, idle tab text (dark) | `ink-subtle`* |
| | solid neutral press and pressed fill (dark) | `neutral-active`* |
| `--colors-gray-500` | descriptions, placeholders, helper text (light) | `ink-subtle`* |
| | solid neutral hover (dark) | `neutral-hover`* |
| | scrollbar thumb on hover (dark) | `scrollbar-hover`* |
| `--colors-gray-600` | modal, drawer and tab bar text, Kbd text (light) | `ink-subtle`* |
| | control border, option card hover border, BottomSheet handle (dark) | `border-strong`* |
| | solid neutral fill, Switch track off (dark) | `neutral` |
| | neutral outline border (dark) | `neutral-border`* |
| | scrollbar thumb (dark) | `scrollbar`* |
| | neutral subtle hover and press (dark, 50 % and 80 %) | `neutral-soft-hover`*, `neutral-soft-active`* |
| `--colors-gray-700` | labels, neutral button text, AppBar and checkbox label (light) | `ink-muted`* |
| | surface, Card, Tabs border (dark) | `border` |
| | Kbd, MultiCombobox chip, neutral ghost and subtle fill (dark) | `neutral-soft`* |
| `--colors-gray-800` | control, checkbox, Card background (dark) | `surface` |
| | overlay border: menu, popover, modal footer (dark) | `border-overlay`* |
| | hover of menu items and options, neutral outline hover, option card and segmented Tabs fill (dark) | `neutral-soft`* |
| `--colors-gray-900` | titles, field values, menu item text (light) | `ink` |
| | text of a solid neutral button, pressed ring (light) | `on-neutral` |
| | Tooltip fill (light) | `surface-inverse` |
| | menu, popover, modal, drawer background (dark) | `surface-overlay` |
| | focus ring offset (dark) | `focus-offset`* |
| | Tooltip text (dark), pressed neutral button text | `on-surface-inverse`, `on-neutral-active`* |
| `--colors-gray-950` | not read by the library | none |

**Blue** (stock `primary`, `info`, `selected` and `focus`)

| v5 variable | Roles in v5 | v6 |
| --- | --- | --- |
| `--colors-blue-50` | subtle fill, outline and ghost hover (light) | `primary-soft`* |
| | Alert, ConfirmModal icon (light) | `info-soft`* |
| | selected option card fill (light) | `selected-soft`* |
| | focused menu item, active option (light) | `item-active`* |
| `--colors-blue-100` | subtle hover, outline and ghost press (light) | `primary-soft-hover`* |
| | current TabBar link fill (light) | `selected-soft`* |
| `--colors-blue-200` | subtle press (light) | `primary-soft-active`* |
| `--colors-blue-300` | outline border (light) | `primary-border`* |
| | Alert border (light) | `info-border`* |
| | Alert text, checked label, current TabBar link (dark) | `info-ink`*, `selected-ink`* |
| `--colors-blue-400` | outline, ghost, subtle text (dark) | `primary-ink`* |
| | Alert and ConfirmModal text (dark) | `info-ink`* |
| | selected option and chip text (dark) | `selected-ink`* |
| | Tabs indicator, menu item check (dark) | `selected` |
| | active item outline (dark) | `focus` |
| `--colors-blue-500` | focus rings and outlines (both) | `focus` |
| | checked box, Switch, radio fill and option card border (dark) | `selected` |
| | subtle fill, hover, press at 10, 20, 30 % (dark) | `primary-soft`*, `primary-soft-hover`*, `primary-soft-active`* |
| | Alert fill at 10 % and border at 30 % (dark) | `info-soft`*, `info-border`* |
| | current TabBar link fill at 20 % (dark) | `selected-soft`* |
| | ThemeToggle system icon | `--ms-theme-toggle-system-color` |
| `--colors-blue-600` | solid primary fill | `primary` |
| | checked box, Switch, radio, option card border, Tabs indicator, menu item check (light) | `selected` |
| | Alert and ConfirmModal text (light) | `info-ink`* |
| `--colors-blue-700` | solid primary hover | `primary-hover`* |
| | outline, ghost, subtle text (light) | `primary-ink`* |
| | Alert text (light) | `info-ink`* |
| | checked label, current TabBar link (light) | `selected-ink`* |
| `--colors-blue-800` | solid primary press, pressed fill | `primary-active`* |
| | outline border (dark) | `primary-border`* |
| `--colors-blue-900` | focused menu item, active option at 40 % (dark) | `item-active`* |
| | hover of the pressed fill (light) | none: the pressed fill stays `primary-active`* |
| `--colors-blue-950` | outline and ghost hover and press at 40 % and 60 % (dark) | `primary-soft`*, `primary-soft-hover`* |
| | selected option card fill at 25 % (dark) | `selected-soft`* |
| | press of the pressed fill (light) | none: the pressed fill stays `primary-active`* |

**Red** (stock `danger`; also invalid fields)

| v5 variable | Roles in v5 | v6 |
| --- | --- | --- |
| `--colors-red-50` | subtle fill, outline and ghost hover (light) | `danger-soft`* |
| | Alert, ConfirmModal icon, danger menu item hover (light) | `danger-soft`* |
| | selected invalid option card (light) | `danger-soft`* |
| `--colors-red-100` | subtle hover, outline and ghost press (light) | `danger-soft-hover`* |
| `--colors-red-200` | subtle press (light) | `danger-soft-active`* |
| `--colors-red-300` | outline and Alert border, invalid option card border (light) | `danger-border`* |
| | Alert text, error text of a checkbox or option (dark) | `danger-ink`* |
| `--colors-red-400` | tone text, destructive menu item text (dark) | `danger-ink`* |
| | invalid field border (dark) | `danger-ink`* |
| `--colors-red-500` | invalid field border and text (light) | `danger-ink`* |
| | ring of an invalid field, checkbox or Switch | `focus-invalid`* |
| | focus outline of a danger button | `focus` |
| | subtle fill, hover, press at 10, 20, 30 % (dark) | `danger-soft`*, `danger-soft-hover`*, `danger-soft-active`* |
| | Alert fill at 10 % and border at 30 % (dark) | `danger-soft`*, `danger-border`* |
| `--colors-red-600` | solid danger fill | `danger` |
| | error text, character count over its limit (light) | `danger-ink`* |
| `--colors-red-700` | solid danger hover | `danger-hover`* |
| | tone text, destructive menu item text (light) | `danger-ink`* |
| `--colors-red-800` | solid danger press, pressed fill | `danger-active`* |
| | outline border (dark) | `danger-border`* |
| `--colors-red-900` | hover of the pressed fill (light) | none: the pressed fill stays `danger-active`* |
| `--colors-red-950` | outline, ghost and menu item hover at 40 % and 60 % (dark), invalid option card at 20 % | `danger-soft`*, `danger-soft-hover`* |

**Green** (stock `success`) and **yellow** (stock `warning`) follow the same pattern with other shades. `T` is `success` for green and `warning` for yellow:

| v5 variable | Roles in v5 | v6 |
| --- | --- | --- |
| `--colors-green-50`, `--colors-yellow-50` | subtle fill, outline and ghost hover, Alert fill (light) | `T-soft`* |
| `--colors-green-100`, `--colors-yellow-100` | subtle hover, outline and ghost press (light) | `T-soft-hover`* |
| | Highlight text (yellow, dark) | `on-highlight` |
| `--colors-green-200`, `--colors-yellow-200` | subtle press (light) | `T-soft-active`* |
| | Highlight fill (yellow, light) | `highlight` |
| `--colors-green-300`, `--colors-yellow-300` | outline and Alert border (light) | `T-border`* |
| | Alert text (dark) | `T-ink`* |
| `--colors-green-400`, `--colors-yellow-400` | tone text (dark) | `T-ink`* |
| | Alert border (yellow, light) | `warning-border`* |
| `--colors-green-500`, `--colors-yellow-500` | subtle fill, hover, press at 10, 20, 30 % (dark) | `T-soft`*, `T-soft-hover`*, `T-soft-active`* |
| | Alert fill at 10 % and border at 30 % (dark) | `T-soft`*, `T-border`* |
| | ThemeToggle light icon (yellow) | `--ms-theme-toggle-light-color` |
| | focus outline of a warning button (yellow, dark) | `focus` |
| `--colors-green-600`, `--colors-yellow-600` | Alert and ConfirmModal text (light) | `T-ink`* |
| | focus outline of a success button (green, light) | `focus` |
| `--colors-green-700`, `--colors-yellow-700` | solid fill | `T` |
| | tone text (light) | `T-ink`* |
| | focus outline of a warning button (yellow, light) | `focus` |
| `--colors-green-800`, `--colors-yellow-800` | solid hover (light) | `T-hover`* |
| | outline border (dark) | `T-border`* |
| | Highlight fill (yellow, dark) | `highlight` |
| `--colors-green-900`, `--colors-yellow-900` | solid press, pressed fill | `T-active`* |
| | Highlight text (yellow, light) | `on-highlight` |
| `--colors-green-950`, `--colors-yellow-950` | outline and ghost hover and press at 40 % and 60 % (dark) | `T-soft`*, `T-soft-hover`* |

The v5 variables that no row names (a `--colors-*` that the library never read, such as `--colors-gray-950`) do nothing in v6 either.

### Other variables

| v5 variable | v6 |
| --- | --- |
| `--radius-sm`, `-md`, `-lg`, `-xl` | `--ms-radius-sm`, `-md`, `-lg`, `-xl` (the scale of the `radius` prop) |
| none (a radius was written in each component) | the family tokens, `--ms-radius-control` and the others, see [theming.md](theming.md#a-fuller-theme) |
| `--spacing` | `--ms-spacing` |
| `--text-xs-fontSize` to `--text-xl-fontSize` | `--ms-font-size-xs` to `--ms-font-size-xl` |
| `--text-xs-lineHeight` to `--text-xl-lineHeight` | `--ms-line-height-xs` to `--ms-line-height-xl` |
| `--leading-relaxed` | `--ms-line-height-relaxed` |
| `--tracking-tight` | `--ms-letter-spacing-tight` |
| `--fontWeight-medium`, `--fontWeight-semibold` | `--ms-font-weight-medium`, `--ms-font-weight-semibold` |
| `--ease-out`, `--ease-in-out` | `--ms-ease-out`, `--ms-ease-in-out` |
| `--container-*` | not a contract. The width of a `Modal` is set by `--ms-modal-max-width-sm`, `-md`, `-lg`, `-xl` and `--ms-modal-width` |
| `--default-transition-duration`, `--default-transition-timing-function` | not a contract. Durations are `--ms-duration-instant`, `-fast`, `-normal`, `-slow` |
| `--default-font-family`, `--default-monoFont-family` and the other `--default-*` | not a contract. Set the font of the page with your own `font-family` on `html`, and the font of the library's components with `--ms-font-family` (`inherit` by default) |
| `--font-sans`, `--font-mono` | not read any more, see the line above |
| `--scrollbar-compensation` | `--ms-scrollbar-compensation` |

## 4. Write the theme

Put the sources on `:root`, light and dark. A v5 remap like this:

```css
:root {
	--colors-blue-600: #0f766e;
	--colors-blue-700: #115e59;
	--colors-gray-900: #1c1b1a;
}
```

becomes, with `derive.css` loaded:

```css
:root {
	--ms-light-color-primary: #0f766e;
	--ms-dark-color-primary: #0f766e;
	--ms-light-color-selected: #0f766e;
	--ms-dark-color-selected: #0f766e;
	--ms-light-color-info: #0f766e;
	--ms-dark-color-info: #0f766e;
	--ms-light-color-ink: #1c1b1a;
	--ms-dark-color-surface-overlay: #1c1b1a;
}
```

Do not write resolved tokens (`--ms-color-primary`) on `:root`: they apply to both modes and cancel the dark switch. The 24 bases are in [theming.md](theming.md#the-base-colours). An app that is only dark sets `class="dark"` on `<html>` and writes only `--ms-dark-*` sources, see [theming.md](theming.md#a-dark-only-app).

## 5. Derived colours

Colours such as hover, pressed, tinted fills, text and borders are derived from the bases. With `derive.css`, they follow your bases. Without it, they keep their stock values, so a theme that changes only `primary` still shows blue states.

- To use it, keep the `derive.css` import of step 1. The list of what it recomputes, and its limits, are in [theming.md](theming.md#derivecss).
- Otherwise set each derived colour you care about by hand, as `--ms-light-color-<name>` and `--ms-dark-color-<name>`.
- The `on-*` colours (text on a solid fill) are never computed: set them whenever the base is not dark enough for white text.
- A theme applied to part of the page uses resolved tokens on an element, plus `data-ms-theme` with `derive.css`: [theming.md](theming.md#theme-part-of-the-page).

## 6. The `ms-` prefix and your classes

Every class of the library now starts with `ms-`, so your utilities (`rounded-md`, `w-full`...) no longer restyle library elements by accident, and a class you pass through `className` beats the library's base styles. Two effects to look for:

- **Selectors that target library classes by name** no longer match. The one documented change is `.tabs-panel-inner`, now `.ms-tabs-panel-inner`, and its animation `tabs-panel-in`, now `ms-tabs-panel-in`. Search your CSS and templates:

  ```bash
  rg -n -e 'tabs-panel' -e '\[class[*^~$]?=' --glob '*.css' --glob '*.tsx' --glob '*.ts'
  ```

  Prefer the slots for new selectors: `[data-ms-slot="tabs-panel-inner"]`.
- **Classes of yours that used to lose now win.** A `className="px-6"` on a component whose padding was set by a library class now applies. Review every `className` and `*ClassName` you pass to a library component and look at the result. Search for them:

  ```bash
  rg -n -e 'className=' -e 'ClassName=' --glob '*.tsx'
  ```

Keep your own classes and variables free of the `ms-` and `--ms-` prefixes.

## 7. Dark overrides now win

The library has no `dark:` classes any more: dark mode switches colour tokens under the `dark` class of `<html>`. A rule of yours such as `dark:bg-gray-900` on a library element used to lose against the library's own dark rule. It now wins. Search the overrides you put on library components and check each one in dark mode:

```bash
rg -n 'dark:' --glob '*.tsx' --glob '*.css'
```

If the override was dead code, delete it. If it was meant to apply, check the colour is right.

## 8. Component states

The library's state rules (hover, pressed, disabled) have a higher specificity than your classes. A `hover:bg-red-100` on a `Button` still loses. Override the token on the element instead:

```tsx
<Button className="[--ms-color-primary-hover:#115e59]">Save</Button>
```

The class above is an arbitrary property of UnoCSS or Tailwind. With plain CSS, give the element a class of yours and set the token in it.

For a rule that applies to every instance, set the token in your theme. The other levers are the [component hooks](theming.md#component-hooks), the [slots](theming.md#slots) and the [`UIProvider` defaults](theming.md#set-default-props-with-uiprovider).

## 9. Renamed and changed

- **Variable**: `--scrollbar-compensation` is `--ms-scrollbar-compensation`. A fixed element anchored to the right edge uses `right: var(--ms-scrollbar-compensation, 0px)`.
- **Classes**: `.tabs-panel-inner` is `.ms-tabs-panel-inner`, `tabs-panel-in` is `ms-tabs-panel-in`.
- **`Select`**: a styled `Select` is now a row that holds the native `select` and its chevron. `className` and `ref` still land on the `select`. Layout classes you put on the `select` (`flex-1`, `col-span-2`, margins, `self-*`) no longer position it: move them to `wrapperClassName`. A selector that targeted the `select` as a direct child of its field must change. An `unstyled` `Select` renders the `select` alone, as before.
- **`radius`**: no component has a default `radius` written in it. Without the prop, a component reads its family token (`--ms-radius-control`...). `radius="md"` reads `--ms-radius-md`, so it follows a scale you redefine.
- **`Modal`**: `size="full"` is new. The `xl` width is no longer capped by a fixed `max-w-4xl`: it is `--ms-modal-max-width-xl` (56rem by default). An `unstyled` `Modal` keeps its open and close animation.
- **`Kbd`**: forwards the native attributes of `<kbd>` and its `ref`.
- **New class props** for the main parts (`headerClassName`, `footerClassName`, `closeButtonClassName`, `confirmButtonClassName`...): see the [CHANGELOG](../CHANGELOG.md). `CopyButton` takes `size`, `variant`, `color`, `radius`, `unstyled` and `className`.
- **`UIProvider components`** and **`useButtonClassName`** are new, see [theming.md](theming.md#set-default-props-with-uiprovider). A `<Link>` styled with `buttonClassName` can use `useButtonClassName` to follow the provider.
- **Icons**: the icons the library draws are masks of `--ms-icon-<key>`. Icon classes you pass through `icon` props keep working.
- **`ThemeToggle` labels**: the accessible name and the tooltip now say the action ("Switch to dark theme"), not the current state ("Current theme: light"). Rename `labels={{ currentTheme }}` to `switchTheme(nextTheme)`, worded as an action, and make a `getAriaLabel` describe the theme the button switches to, which is what it now receives:

  ```bash
  rg -n -e 'currentTheme' -e 'getAriaLabel' -e 'Current theme' --glob '*.tsx' --glob '*.ts'
  ```

- **`BottomSheetProps`**: it is a union that requires a `title` or an `aria-label` (a sheet with an `aria-label` has no header row). An `interface` can no longer extend it (use an intersection), `Omit` and `Pick` over it merge the two cases and no longer type-check when spread back (apply them to one case, `Extract<BottomSheetProps, { title: NonNullable<React.ReactNode> }>` for a titled sheet), and a `title` that may be `null` or `undefined` has to be narrowed first. `onClose` also receives the reason (`'escape'`, `'backdrop'`, `'close-button'`, `'handle'` or `'drag'`); a callback without a parameter keeps working.
- **`TabBarLink` labels**: they stay on one line and end with an ellipsis instead of wrapping. Shorten labels that do not fit their column; the accessible name keeps the whole label.

## 10. Exits and tests

A `Modal`, `ConfirmModal`, `Drawer`, `BottomSheet`, `SidePanel`, `Menu`, `ContextMenu`, `Popover`, `Tooltip` or toast now stays mounted until its own exit transition or animation ends, instead of for a fixed 150 or 200 ms. The `onExited` callback runs at that moment. An exit without a transition (reduced motion, `unstyled`, `display: none`, a test environment without the stylesheet) unmounts at once.

- Replace fixed waits (`setTimeout(…, 200)`, `advanceTimersByTime(150)`) with a wait for the result: `waitForElementToBeRemoved`, or `findBy*` and `waitFor` assertions. Search for them:

  ```bash
  rg -n -e 'advanceTimersByTime\((150|200)' -e 'setTimeout\([^)]*(150|200)' -e 'waitFor\([^)]*(150|200)'
  ```

- A dialog, menu or popover that is closing is `inert`: it cannot be focused or clicked, and a closing menu cannot run an item twice. A test that clicks during the exit now does nothing. Wait for the element to leave, or assert before closing.
- Tests that asserted library class names (`toHaveClass('shadow-lg')`) must assert the slot (`data-ms-slot`) or the computed style instead.
- Tests that query the `ThemeToggle` by its old name (`getByRole('button', { name: 'Current theme: light' })`) use the new one, which names the next theme of the `light` → `dark` → `system` cycle.
- Tests that query the handle of a `BottomSheet` by role: with a `title` and no `handleLabel`, the handle is hidden from screen readers and is not a button, so query the close button. With a `handleLabel`, or without a `title`, the handle is a named button whose name can match the close button's: target the close button by `data-ms-slot="bottom-sheet-close"`.

## 11. Changes of default rendering

The stock theme merges near-identical shades, so some defaults changed. If your app overrode none of the colours involved, this is what your users see. `T` stands for a tone (`primary`, `danger`, `success`, `warning`).

| Component | Before | After |
| --- | --- | --- |
| Outline and ghost buttons, hover and press, dark | `T-950` at 40 % and 60 % | `T-soft` and `T-soft-hover` (`T-500` at 10 % and 20 %) |
| Neutral outline and ghost buttons, hover, light | gray-50 (outline), gray-100 (ghost) | `neutral-soft` (gray-100), `neutral-soft-hover` on press |
| Pressed solid button, hover and press | darker shade on hover and press | keeps its pressed fill (`T-active`), with its own text token |
| Button focus outline | one colour per tone (red-500, green-600, yellow-700...) | `focus` (blue-500) for every tone |
| Active option outline in lists, dark | blue-400 | `focus` (blue-500) |
| Tone text (Button, Badge, Alert, ConfirmModal, character count) | 600 or 700 in light, 300 or 400 in dark | `T-ink` (700 in light, 300 in dark) |
| Border of an invalid field, checkbox or option card | red-500 in light, red-400 in dark | `danger-ink` (red-700 in light, red-300 in dark) |
| Secondary text (descriptions, placeholders), light | gray-500 and gray-600 | `ink-subtle` (gray-600) |
| Hovered menu item and list option | gray-50 in light, gray-800 at 60 % in dark | `neutral-soft` |
| `Alert` border, dark | `T-500` at 30 % | `T-border` (`T-800`) |
| `Alert` border of the warning tone, light | yellow-400 | `warning-border` (yellow-300) |
| Current `TabBarLink` fill | blue-100 in light, blue-500 at 20 % in dark | `selected-soft` (blue-50 in light, blue-500 at 20 % in dark) |
| Selected option card fill, dark | blue-950 at 25 % | `selected-soft` (blue-500 at 20 %) |
| `Tabs` indicator and menu item check, dark | blue-400 | `selected` (blue-500) |
| `MultiCombobox` chips, segmented `Tabs` fill, `Kbd` | gray-100 or 200 in light, gray-700 or 800 at 50 % in dark | `neutral-soft` |
| `SplitButton` divider, neutral solid | gray-400 | `on-neutral` at 40 % |
| `ThemeToggle` icons | blue-500, yellow-500 and a gray | `primary-ink`, `warning-ink` and `ink-muted` |
| `ConfirmModal` icons | filled icons | the outline icons of `Alert` |
| `MultiCombobox` field and list | small radius | medium radius |
| `Tooltip` | large radius | medium radius |
| `Tabs` panel entry | travels 6 px, CSS `ease-out` | travels 4 px (`--ms-enter-offset`), `--ms-ease-out` |
| `Select` chevron | never drawn (a bug) | drawn, in the text colour |

## 12. Check the result

1. Build and run the app. Open the pages that use the library in light mode, then in dark mode, and compare them with the v5 build side by side. The rows of [step 11](#11-changes-of-default-rendering) are expected differences; anything else is a regression to look into (a class of yours that now wins, a `dark:` override that now applies, a role you did not set in a source).
2. Tab through the page: every control shows a focus ring or outline in the `focus` colour.
3. Open every dialog, menu and toast: each one opens, closes and leaves no element behind.
4. Check the server render, if the app has one. Reload with the cache disabled and the network throttled, once with the OS in dark mode: there is no light frame before the page turns dark, and the console has no hydration warning. The inline `THEME_INIT_SCRIPT` must come before the stylesheet in `<head>`.
5. Run the tests and the type check.

## 13. Remove `!important` overrides

Overrides written to beat the library's classes (`!important`, or a `!` prefix on a utility) are usually no longer needed: your class wins by load order. Search for them, remove one, reload and compare:

```bash
rg -n -e '!important' -e '(^|[ "`])![a-z\[-][a-z0-9:\[\]_-]*' --glob '*.css' --glob '*.tsx'
```

Keep one only if the page changes when you remove it. If the cause is a state rule of the library, replace it with a token (step 8).
