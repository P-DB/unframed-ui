---
'@unframed/tokens': major
'@unframed/core': major
'@unframed/react': major
'@unframed/vue': major
'@unframed/angular': major
'@unframed/cli': major
'@unframed/mcp': major
---

**Unframed 1.0.** The public API listed on the [Stability](https://p-db.github.io/unframed-ui/docs/stability) page is now stable: from here, only a major release breaks it. A plain `npm install @unframed/core` now gets 1.0; the `@rc` tag is no longer needed.

What changed since 0.13, across the release candidates (each listed in its own entry below):

- **Renamed before the freeze:** the menu and dropdown event `uf-select` is now `uf-item-select`, and the multi-select part `chip-remove` is now `chip-remove-button`.
- **New:** `<uf-button-group>`, Windows high contrast (forced colors) support in every component, and `@unframed/mcp`, an MCP server that lets AI coding tools look up components and check the code they write.
- **Types:** table rows typed by your own interfaces, typed table columns, and any autofill token in `autocomplete`.
- **Tested** against the oldest supported React (18.0), Vue (3.4) and Angular (20.0), as well as the latest.
