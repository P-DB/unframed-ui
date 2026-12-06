# @unframed/mcp

## 1.0.0

### Major Changes

- 9e7d7d7: **Unframed 1.0.** The public API listed on the [Stability](https://p-db.github.io/unframed-ui/docs/stability) page is now stable: from here, only a major release breaks it. A plain `npm install @unframed/core` now gets 1.0; the `@rc` tag is no longer needed.
  
  What changed since 0.13, across the release candidates (each listed in its own entry below):
  
  - **Renamed before the freeze:** the menu and dropdown event `uf-select` is now `uf-item-select`, and the multi-select part `chip-remove` is now `chip-remove-button`.
  - **New:** `<uf-button-group>`, Windows high contrast (forced colors) support in every component, and `@unframed/mcp`, an MCP server that lets AI coding tools look up components and check the code they write.
  - **Types:** table rows typed by your own interfaces, typed table columns, and any autofill token in `autocomplete`.
  - **Tested** against the oldest supported React (18.0), Vue (3.4) and Angular (20.0), as well as the latest.

### Minor Changes

- 73c3717: New `@unframed/mcp`: an MCP server that AI coding tools (Claude Code, Cursor, VS Code and others) start on their own, so they look up the real API instead of guessing. `list_components` finds the right component, `get_component` returns its examples and full API, and `validate_usage` checks the code the assistant wrote: unknown tags, attributes and events, invalid values, `disabled="false"`, and missing labels, each with its line and a fix. Setup is on the [AI assistants](https://p-db.github.io/unframed-ui/docs/ai-assistants) page.

### Patch Changes

- 8db841b: The server tells agents how to import the components in each framework. `list_components` and `get_component` give the React, Vue and Angular imports, like `import { UfButton } from '@unframed/react'`. Before, they only gave the core entry (`@unframed/core/button`), and agents guessed `@unframed/react/button`, which doesn't exist. The new `get_framework_guide` tool returns the setup for HTML, React, Vue or Angular. `validate_usage` also flags imports that don't exist: subpaths of `@unframed/react` and `@unframed/vue`, unknown Angular entries, and names without the `Uf` prefix, like `Button`.
- be1cd6a: `validate_usage` accepts HTML's own event handler attributes on custom elements, like `<uf-button onclick="save()">`, instead of reporting an unknown attribute. A handler for an event the element never fires is still flagged.
- b988a84: `validate_usage` no longer reports false errors in Vue templates: a bound value like `:sort-direction="dir"` is read as an expression, not as the text `dir`, and `v-model` written out (`:model-value` with `@update:model-value`, or `v-model:indeterminate`) is accepted on form controls. Static values on `<UfX>` wrappers are still checked.
- c4f3dc6: The table docs that the agent skill and the MCP server serve show how to type columns in TypeScript: `const columns: TableColumn<Invoice>[]`. Without it, a separate `const columns = [...]` widens `align` to `string`, and `columns` rejects it.

## 1.0.0-rc.9

No changes in this release.

## 1.0.0-rc.8

### Patch Changes

- be1cd6a: `validate_usage` accepts HTML's own event handler attributes on custom elements, like `<uf-button onclick="save()">`, instead of reporting an unknown attribute. A handler for an event the element never fires is still flagged.

## 1.0.0-rc.7

No changes in this release.

## 1.0.0-rc.6

### Patch Changes

- 8db841b: The server tells agents how to import the components in each framework. `list_components` and `get_component` give the React, Vue and Angular imports, like `import { UfButton } from '@unframed/react'`. Before, they only gave the core entry (`@unframed/core/button`), and agents guessed `@unframed/react/button`, which doesn't exist. The new `get_framework_guide` tool returns the setup for HTML, React, Vue or Angular. `validate_usage` also flags imports that don't exist: subpaths of `@unframed/react` and `@unframed/vue`, unknown Angular entries, and names without the `Uf` prefix, like `Button`.

## 1.0.0-rc.5

### Patch Changes

- c4f3dc6: The table docs that the agent skill and the MCP server serve show how to type columns in TypeScript: `const columns: TableColumn<Invoice>[]`. Without it, a separate `const columns = [...]` widens `align` to `string`, and `columns` rejects it.

## 1.0.0-rc.4

### Patch Changes

- b988a84: `validate_usage` no longer reports false errors in Vue templates: a bound value like `:sort-direction="dir"` is read as an expression, not as the text `dir`, and `v-model` written out (`:model-value` with `@update:model-value`, or `v-model:indeterminate`) is accepted on form controls. Static values on `<UfX>` wrappers are still checked.

## 1.0.0-rc.3

### Minor Changes

- 73c3717: New `@unframed/mcp`: an MCP server that AI coding tools (Claude Code, Cursor, VS Code and others) start on their own, so they look up the real API instead of guessing. `list_components` finds the right component, `get_component` returns its examples and full API, and `validate_usage` checks the code the assistant wrote: unknown tags, attributes and events, invalid values, `disabled="false"`, and missing labels, each with its line and a fix. Setup is on the [AI assistants](https://p-db.github.io/unframed-ui/docs/ai-assistants) page.
