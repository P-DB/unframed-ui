# @unframed/core

[![npm](https://img.shields.io/npm/v/@unframed/core?color=6930c3)](https://www.npmjs.com/package/@unframed/core)

Accessible, themeable web components built with Lit. They work in React, Vue, Angular, Svelte, Astro or plain HTML.

```bash
npm install @unframed/core @unframed/tokens
```

```js
import '@unframed/tokens/tokens.css';
import '@unframed/core/button'; // or import '@unframed/core' for everything
```

```html
<uf-button variant="primary">Save</uf-button>
```

Every form control works inside a native `<form>`: it submits, resets, validates and respects `<fieldset disabled>`.

**[Documentation](https://p-db.github.io/unframed-ui/)** · **[Storybook](https://p-db.github.io/unframed-ui/storybook/)** · **[GitHub](https://github.com/P-DB/unframed-ui)**

MIT licensed. Stable from 1.0: only a major release breaks the API ([stability policy](https://p-db.github.io/unframed-ui/docs/stability)).
