---
'@unframed/core': minor
'@unframed/react': minor
'@unframed/vue': minor
'@unframed/angular': minor
---

Two names change before the 1.0 API freeze, so they can't be confused with others.

- **The `uf-select` event is now `uf-item-select`**, on `<uf-menu>` and `<uf-dropdown>`. The old name was also the tag of `<uf-select>`, the select field, which fires the native `change`. Update your listeners: `addEventListener('uf-item-select', …)`, `onUfItemSelect` in React, `@uf-item-select` in Vue, `(uf-item-select)` in Angular. The detail is unchanged.
- **`<uf-multi-select>`'s `chip-remove` part is now `chip-remove-button`**, like `remove-button` in `<uf-file-upload>` and `close-button` elsewhere. Update `::part(chip-remove)` selectors.
