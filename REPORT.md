# CaseGuard Rich Text Viewer Assignment Report

## Key Objectives

### Zero Dependencies
The `rtv` package is built without third-party dependencies. It uses only the DOM APIs to render content.

### TypeScript Best Practices
All public APIs and document structures are strongly typed. The core viewer supports structured documents, and plugins can extend block rendering without modifying package source code.

### Performance Optimization
Rendering uses:
- A single root container and `DocumentFragment` batching to reduce DOM reflows.
- A simple rendering pipeline that avoids unnecessary repeated DOM operations.

### Plugin Support
The viewer supports plugins that can render new block node types. Plugins can also inject scoped CSS into the viewer’s Shadow DOM.

### Self-Contained Package
The `rtv` package does not import or reference any code from the demo app. The demo only consumes the package via its public exports.

### Read-Only Rendering
The viewer is strictly read-only and only renders structured input.

### Content Style Isolation
The viewer renders into a Shadow DOM to isolate styles from global CSS. All element styling is controlled by the structured input and plugin CSS.

---

## Package Design
The package exposes:
- `RichTextViewer` class for rendering.
- Typed document models (`RichTextDocument`, block and inline nodes).
- A `RichTextViewerPlugin` interface for extending block rendering.

Rendering approach:
- Block rendering for paragraphs, headings, and lists.
- Inline rendering for text and links.
- Styling is applied through `marks` (bold/italic/underline/color).

---

## Plugin Support

### How plugin support works
- The viewer holds a list of registered plugins.
- When a block node is not a built-in type, the viewer asks each plugin if it can render the node.
- The first plugin that returns `true` from `canRenderBlock()` is used to render that block.
- Plugins can also provide `styles` which are injected into the viewer Shadow DOM.

### How to create a plugin
1. Create an object that satisfies `RichTextViewerPlugin`:
   - `name`
   - `canRenderBlock(node)`
   - `renderBlock(node, ctx)`
   - optional `styles`
2. Register it:
   - `viewer.registerPlugin(myPlugin)`
3. Use it by providing structured input with a `type` that the plugin recognizes.

---

## Known Issues
- The plugin node typing is permissive (`[key: string]: unknown]`) to keep the core package flexible. Plugins should validate node shape at runtime.
- No HTML sanitization is required because the viewer renders structured JSON rather than raw HTML.

---

## References
- TypeScript documentation (typing and module exports)
- MDN Web Docs (DOM APIs, Shadow DOM)
- Generative AI (ChatGPT) used for code review and drafting this report
