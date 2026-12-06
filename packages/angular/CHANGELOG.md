# @unframed/angular

## 1.0.0

### Major Changes

- 9e7d7d7: **Unframed 1.0.** The public API listed on the [Stability](https://p-db.github.io/unframed-ui/docs/stability) page is now stable: from here, only a major release breaks it. A plain `npm install @unframed/core` now gets 1.0; the `@rc` tag is no longer needed.
  
  What changed since 0.13, across the release candidates (each listed in its own entry below):
  
  - **Renamed before the freeze:** the menu and dropdown event `uf-select` is now `uf-item-select`, and the multi-select part `chip-remove` is now `chip-remove-button`.
  - **New:** `<uf-button-group>`, Windows high contrast (forced colors) support in every component, and `@unframed/mcp`, an MCP server that lets AI coding tools look up components and check the code they write.
  - **Types:** table rows typed by your own interfaces, typed table columns, and any autofill token in `autocomplete`.
  - **Tested** against the oldest supported React (18.0), Vue (3.4) and Angular (20.0), as well as the latest.

### Minor Changes

- f3a2e7c: Two names change before the 1.0 API freeze, so they can't be confused with others.
  
  - **The `uf-select` event is now `uf-item-select`**, on `<uf-menu>` and `<uf-dropdown>`. The old name was also the tag of `<uf-select>`, the select field, which fires the native `change`. Update your listeners: `addEventListener('uf-item-select', …)`, `onUfItemSelect` in React, `@uf-item-select` in Vue, `(uf-item-select)` in Angular. The detail is unchanged.
  - **`<uf-multi-select>`'s `chip-remove` part is now `chip-remove-button`**, like `remove-button` in `<uf-file-upload>` and `close-button` elsewhere. Update `::part(chip-remove)` selectors.
- fa87309: New `<uf-button-group>`: related buttons joined into one bar. Neighbors share one border, only the outer corners are rounded, and filled or ghost buttons get a thin line between them. Buttons stay joined when wrapped in a tooltip or used as a dropdown trigger, so it makes split buttons too. `orientation="vertical"` stacks them, and a `label` names the group for assistive tech.

### Patch Changes

- c02a052: Handlers of custom events, like `(uf-hide)` or `(uf-tab-change)`, run once per event instead of twice. Angular already listens to the element's native event, and the outputs re-emitted it. The outputs still type `$event`, but no longer emit: to listen from code, use `addEventListener` on the component's `el`.
- e080a14: The README and the `UNFRAMED` docs no longer say it bundles every component: Angular keeps only the components a template uses, so `UNFRAMED` doesn't make an app bigger.
- 534b4ca: Typed data and autofill hints type-check as written. `<uf-table>` takes rows typed by your own interfaces or type aliases, like `rows={orders}` with `orders: Order[]`, and `TableColumn<Order>` types `row` in `format` and `compare` and suggests the keys of `Order`. `TableRow` is now `object`: to read a property of `table.rows` by a dynamic key, cast the rows to your own type. `autocomplete` on `<uf-input>`, `<uf-textarea>` and `<uf-select>` accepts any HTML autofill token, such as `nickname`, which TypeScript's `AutoFill` type leaves out, and still suggests the common ones.
- Updated dependencies [9e7d7d7]
- Updated dependencies [f3a2e7c]
- Updated dependencies [fa87309]
- Updated dependencies [182bfc3]
- Updated dependencies [283ffd3]
- Updated dependencies [21b66d6]
- Updated dependencies [ab6808b]
- Updated dependencies [499ea0d]
- Updated dependencies [534b4ca]
  - @unframed/core@1.0.0

## 1.0.0-rc.9

### Minor Changes

- f3a2e7c: Two names change before the 1.0 API freeze, so they can't be confused with others.
  
  - **The `uf-select` event is now `uf-item-select`**, on `<uf-menu>` and `<uf-dropdown>`. The old name was also the tag of `<uf-select>`, the select field, which fires the native `change`. Update your listeners: `addEventListener('uf-item-select', …)`, `onUfItemSelect` in React, `@uf-item-select` in Vue, `(uf-item-select)` in Angular. The detail is unchanged.
  - **`<uf-multi-select>`'s `chip-remove` part is now `chip-remove-button`**, like `remove-button` in `<uf-file-upload>` and `close-button` elsewhere. Update `::part(chip-remove)` selectors.

### Patch Changes

- Updated dependencies [f3a2e7c]
  - @unframed/core@1.0.0-rc.9

## 1.0.0-rc.8

### Patch Changes

- @unframed/core@1.0.0-rc.8

## 1.0.0-rc.7

### Patch Changes

- Updated dependencies [283ffd3]
  - @unframed/core@1.0.0-rc.7

## 1.0.0-rc.6

### Patch Changes

- @unframed/core@1.0.0-rc.6

## 1.0.0-rc.5

### Patch Changes

- @unframed/core@1.0.0-rc.5

## 1.0.0-rc.4

### Patch Changes

- 534b4ca: Typed data and autofill hints type-check as written. `<uf-table>` takes rows typed by your own interfaces or type aliases, like `rows={orders}` with `orders: Order[]`, and `TableColumn<Order>` types `row` in `format` and `compare` and suggests the keys of `Order`. `TableRow` is now `object`: to read a property of `table.rows` by a dynamic key, cast the rows to your own type. `autocomplete` on `<uf-input>`, `<uf-textarea>` and `<uf-select>` accepts any HTML autofill token, such as `nickname`, which TypeScript's `AutoFill` type leaves out, and still suggests the common ones.
- Updated dependencies [534b4ca]
  - @unframed/core@1.0.0-rc.4

## 1.0.0-rc.3

### Patch Changes

- @unframed/core@1.0.0-rc.3

## 1.0.0-rc.2

### Patch Changes

- e080a14: The README and the `UNFRAMED` docs no longer say it bundles every component: Angular keeps only the components a template uses, so `UNFRAMED` doesn't make an app bigger.
- @unframed/core@1.0.0-rc.2

## 1.0.0-rc.1

### Patch Changes

- c02a052: Handlers of custom events, like `(uf-hide)` or `(uf-tab-change)`, run once per event instead of twice. Angular already listens to the element's native event, and the outputs re-emitted it. The outputs still type `$event`, but no longer emit: to listen from code, use `addEventListener` on the component's `el`.
- Updated dependencies [ab6808b]
- Updated dependencies [499ea0d]
  - @unframed/core@1.0.0-rc.1

## 1.0.0-rc.0

### Major Changes

- 5ae4be7: Unframed 1.0, release candidate. The public API listed on the [Stability](https://p-db.github.io/unframed-ui/docs/stability) page is now stable: from 1.0, only major releases break it. Install the release candidate with the `rc` tag, like `npm install @unframed/core@rc`, and report anything that should change before 1.0.

### Minor Changes

- fa87309: New `<uf-button-group>`: related buttons joined into one bar. Neighbors share one border, only the outer corners are rounded, and filled or ghost buttons get a thin line between them. Buttons stay joined when wrapped in a tooltip or used as a dropdown trigger, so it makes split buttons too. `orientation="vertical"` stacks them, and a `label` names the group for assistive tech.

### Patch Changes

- Updated dependencies [fa87309]
- Updated dependencies [182bfc3]
- Updated dependencies [5ae4be7]
- Updated dependencies [21b66d6]
  - @unframed/core@1.0.0-rc.0

## 0.13.1

### Patch Changes

- Updated dependencies [4b58708]
  - @unframed/core@0.13.1

## 0.13.0

### Minor Changes

- 15910b1: Three new components:
  
  - `<uf-empty-state>`: an icon, a heading, an explanation and actions, for empty lists and searches without results. New built-in icon `inbox`.
  - `<uf-segmented-control>`: one choice among a few options side by side, from plain `<option>` children. A radio group with arrow keys, a form control with `v-model` and `ngModel`.
  - `<uf-multi-select>`: pick several options from a list you can search, shown as chips with remove buttons. Every value is submitted under the field's name; `v-model` and `ngModel` bind an array. New translatable text `removeOption`, in every built-in language.

### Patch Changes

- Updated dependencies [15910b1]
  - @unframed/core@0.13.0

## 0.12.0

### Minor Changes

- 5163e46: Three new components:
  
  - `<uf-divider>`: a horizontal or vertical separator, with an optional label like "or".
  - `<uf-skeleton>`: a placeholder for content that's loading, as lines of text, a block or a circle, with a shimmer that stops for reduced motion. It's hidden from screen readers: mark the loading region with `aria-busy="true"`.
  - `<uf-number-input>`: a number field with minus and plus buttons, `min`, `max` and `step`, and `stepUp()`/`stepDown()`. Its value is a number, or `null` while empty: `v-model` in Vue, and `ngModel`/`formControl` in Angular with the new `UfOptionalNumberValueAccessor`. New translatable texts `decrease` and `increase`, in every built-in language.

### Patch Changes

- Updated dependencies [69320d1]
- Updated dependencies [5163e46]
- Updated dependencies [fcfe53f]
  - @unframed/core@0.12.0

## 0.11.0

### Minor Changes

- 2e09890: New `<uf-alert>`: a message in the page, like "Your trial ends in 3 days". Six variants by meaning (`info` by default), each with its icon; a `heading`, `actions` below the message, and `closable` for a close button that hides it (`hide()`, `show()`, `uf-hide`, `uf-show`). `warning` and `danger` alerts are announced right away, the others politely.

### Patch Changes

- Updated dependencies [2e09890]
- Updated dependencies [ad59a0b]
- Updated dependencies [f79c00c]
  - @unframed/core@0.11.0

## 0.10.0

### Minor Changes

- 0d36b86: API review before 1.0. Some names change, so check the migration notes.
  
  **Breaking changes**
  
  - `uf-show` and `uf-hide` no longer bubble. Closing a dropdown, combobox or date picker inside a dialog used to fire the dialog's `uf-hide` too (in React, `onUfHide={() => setOpen(false)}` closed the whole dialog). Listen on the component itself, as before; a listener on an ancestor needs `{ capture: true }`.
  - `<uf-tabs>`: `active` is now `value`, like the other components that hold a selection. `<uf-tabs active="billing">` becomes `<uf-tabs value="billing">`, `tabs.active` becomes `tabs.value`.
  - `<uf-card>`: `variant` is now `appearance`, like on the badge (`variant` is a color, `appearance` a style). The type `CardVariant` is now `CardAppearance`.
  - CSS custom properties: `--uf-radio-checked-color` is now `--uf-radio-checked-bg` (like the checkbox and switch), `--uf-slider-fill-color` is now `--uf-slider-indicator-color` (like progress and spinner).
  - `<uf-checkbox-group>`: `sync()` is gone. "Select all" now updates by itself when a checkbox is checked from code.
  
  **New**
  
  - `size="lg"` on badge, pagination and progress.
  - `size` (`sm`, `md`, `lg`) on checkbox, switch, slider and file upload, and on the radio group for its radios.
  - `<uf-tooltip>` emits `uf-show` and `uf-hide`.
  - Toasts have an `accent` variant, with new `--uf-color-toast-accent-*` tokens.
  - The combobox documents the `--uf-field-*` custom properties it already supported.

### Patch Changes

- Updated dependencies [9c5e420]
- Updated dependencies [0d36b86]
- Updated dependencies [bc08067]
  - @unframed/core@0.10.0

## 0.9.0

### Minor Changes

- cfc8621: Two new components:
  
  - `<uf-file-upload>`: choose files with a button or by dragging them onto a drop zone; `accept` and `max-size` refuse files with a clear message; submits like a native file input. `v-model` in Vue binds the files, and Angular gets `UfFilesValueAccessor` for `ngModel` and `formControl`.
  - `<uf-date-range-picker>`: type or pick a start and an end date; the value is an ISO 8601 interval, `YYYY-MM-DD/YYYY-MM-DD`, with `start` and `end` for the two dates. `<uf-calendar range>` picks a range inline.
  
  New built-in icons `upload` and `file`, and new translatable texts for both components, in every built-in language. The date picker no longer stays open when it's closed from code while still opening.
  
  The Unframed skill is also a Claude Code plugin: `/plugin marketplace add P-DB/unframed-ui`, then `/plugin install unframed@unframed`.

### Patch Changes

- Updated dependencies [8023897]
- Updated dependencies [cfc8621]
- Updated dependencies [1a13a33]
- Updated dependencies [e5e2a12]
  - @unframed/core@0.9.0

## 0.8.0

### Minor Changes

- 38e5886: Five new components:
  
  - `<uf-progress>`: a progress bar, with a value or indeterminate, an optional percentage, and colors by meaning.
  - `<uf-spinner>`: shows that something is loading; announced as "Loading" (translatable) or its `label`.
  - `<uf-slider>`: picks a number in a range, built on the native range input; submits with forms, `v-model` in Vue, `ngModel` and `formControl` in Angular (new `UfNumberValueAccessor`).
  - `<uf-breadcrumbs>` and `<uf-breadcrumb-item>`: the path to the current page, as a navigation landmark, with custom separators.
  - `<uf-drawer>`: a modal panel that slides in from any edge, with everything `<uf-dialog>` does.
  
  New translatable texts: `progress`, `loading` and `breadcrumb`, in every built-in language.

### Patch Changes

- Updated dependencies [38e5886]
  - @unframed/core@0.8.0

## 0.7.0

### Minor Changes

- df798dd: Angular SSR: bound inputs and form values (`[disabled]`, `formControl`, `ngModel`) are written as attributes in the server-rendered HTML, so components start in the right state before hydration.

### Patch Changes

- Updated dependencies [2f168c9]
  - @unframed/core@0.7.0

## 0.6.1

### Patch Changes

- Updated dependencies [e69bcb5]
  - @unframed/core@0.6.1

## 0.6.0

### Patch Changes

- Updated dependencies [68a7151]
- Updated dependencies [9830033]
- Updated dependencies [a5e9cab]
  - @unframed/core@0.6.0

## 0.5.0

### Minor Changes

- 65aec48: New Date picker (`<uf-date-picker>`): type a date in the page language's format or pick one from a calendar popup. The value is `YYYY-MM-DD`; `min`, `max`, `isDateDisabled` and `required` validate natively in forms; `v-model` and Angular forms work. The calendar is also its own element, `<uf-calendar>`. New translation keys for its texts, and for the combobox's result count, which was English only.

### Patch Changes

- Updated dependencies [9103ad2]
- Updated dependencies [65aec48]
- Updated dependencies [9103ad2]
- Updated dependencies [1a3c437]
  - @unframed/core@0.5.0

## 0.4.0

### Patch Changes

- Updated dependencies [89941ad]
  - @unframed/core@0.4.0

## 0.3.0

### Minor Changes

- f721e60: Angular: every component has its own entry point, like `@unframed/angular/input`, which loads only that component and exports its form directive. Importing components by name from `@unframed/angular` is tree-shaken too: an app using only `UfButton` now bundles about 26 KB of Unframed code instead of 140 KB. `UNFRAMED` still brings everything.
  
  React and Vue: the wrappers for sub-elements (`UfTab`, `UfTabPanel`, `UfMenuItem`, `UfAccordionItem`) load only their component's module instead of the whole library.
- 453f778: New components: Badge (`<uf-badge>`), Avatar (`<uf-avatar>`), Card (`<uf-card>`), Table (`<uf-table>`) with sorting and custom cells, and Pagination (`<uf-pagination>`). They come with React, Vue and Angular wrappers, and the CLI can copy them. Tokens add `--uf-color-info` and `--uf-color-info-subtle`, and the icon set adds `user`.

### Patch Changes

- Updated dependencies [453f778]
- Updated dependencies [89fb75d]
  - @unframed/core@0.3.0

## 0.2.0

### Patch Changes

- Updated dependencies [6982a9b]
  - @unframed/core@0.2.0

## 0.1.0

### Minor Changes

- b82e173: First public release: 20 accessible, form-ready web components with design tokens and light/dark themes; React, Vue and Angular packages; and a CLI to copy components into your project.

### Patch Changes

- Updated dependencies [b82e173]
  - @unframed/core@0.1.0
