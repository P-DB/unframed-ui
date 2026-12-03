---
'@unframed/mcp': patch
---

`validate_usage` accepts HTML's own event handler attributes on custom elements, like `<uf-button onclick="save()">`, instead of reporting an unknown attribute. A handler for an event the element never fires is still flagged.
