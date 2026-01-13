import type {
  RichTextViewerState,
  RichTextBlockNode,
  RichTextInlineNode,
  TextMarks,
  RichTextParagraphNode,
  RichTextHeadingNode,
  RichTextListNode,
} from "./rich-text-viewer-state";
import type { RichTextViewerPlugin, RichTextViewerPluginRenderContext } from "./rich-text-viewer-plugin";

export class RichTextViewer {
  private host: HTMLElement;
  private shadow: ShadowRoot;
  private root: HTMLDivElement;

  private plugins: RichTextViewerPlugin[] = [];
  private pluginStyleNames = new Set<string>();

  constructor(container: HTMLElement, plugins?: RichTextViewerPlugin[]) {
    this.host = container;
    this.shadow = this.host.attachShadow({ mode: "open" });

    this.root = document.createElement("div");
    this.root.style.display = "block";

    const style = document.createElement("style");
    style.textContent = `
      :host { all: initial; }
      .rtv-root { font-family: Arial, sans-serif; font-size: 14px; line-height: 1.4; }

      p { margin: 0 0 12px 0; }
      p:last-child { margin-bottom: 0; }

      h1, h2, h3 { margin: 0 0 12px 0; font-weight: 700; }
      h1 { font-size: 26px; }
      h2 { font-size: 20px; }
      h3 { font-size: 16px; }

      a { text-decoration: underline; cursor: pointer; }

      ul, ol { margin: 0 0 12px 24px; padding: 0; }
      li { margin: 6px 0; }
    `;

    this.root.className = "rtv-root";
    this.shadow.appendChild(style);
    this.shadow.appendChild(this.root);

    if (plugins) plugins.forEach((p) => this.registerPlugin(p));
  }

  registerPlugin(plugin: RichTextViewerPlugin): void {
    this.plugins.push(plugin);

    if (plugin.styles && !this.pluginStyleNames.has(plugin.name)) {
      const style = document.createElement("style");
      style.setAttribute("data-rtv-plugin", plugin.name);
      style.textContent = plugin.styles;
      this.shadow.appendChild(style);
      this.pluginStyleNames.add(plugin.name);
    }
  }

  setState(state: RichTextViewerState): void {
    this.root.innerHTML = "";
    const frag = document.createDocumentFragment();

    for (const node of state.document.children) {
      frag.appendChild(this.renderBlock(node));
    }

    this.root.appendChild(frag);
  }

  private isParagraph(node: RichTextBlockNode): node is RichTextParagraphNode {
    return node.type === "paragraph";
  }

  private isHeading(node: RichTextBlockNode): node is RichTextHeadingNode {
    return node.type === "heading";
  }

  private isList(node: RichTextBlockNode): node is RichTextListNode {
    return node.type === "list";
  }

  private renderBlock(node: RichTextBlockNode): HTMLElement {
    // Core blocks (fully typed)
    if (this.isParagraph(node)) {
      const p = document.createElement("p");
      this.applyMarks(p, node.marks);
      node.children.forEach((child) => p.appendChild(this.renderInline(child)));
      return p;
    }

    if (this.isHeading(node)) {
      const tag = node.level === 1 ? "h1" : node.level === 2 ? "h2" : "h3";
      const h = document.createElement(tag);
      this.applyMarks(h, node.marks);
      node.children.forEach((child) => h.appendChild(this.renderInline(child)));
      return h;
    }

    if (this.isList(node)) {
      const listEl = document.createElement(node.ordered ? "ol" : "ul");
      this.applyMarks(listEl, node.marks);

      for (const item of node.items) {
        const li = document.createElement("li");
        this.applyMarks(li, item.marks);
        item.children.forEach((child) => li.appendChild(this.renderInline(child)));
        listEl.appendChild(li);
      }

      return listEl;
    }

    // Plugin blocks (treat as unknown shape, plugin decides)
    const ctx: RichTextViewerPluginRenderContext = {
      renderInline: (n) => this.renderInline(n),
      applyMarks: (el, marks) => this.applyMarks(el, marks),
      createElement: (tag) => document.createElement(tag),
    };

    for (const plugin of this.plugins) {
      if (plugin.canRenderBlock(node)) {
        return plugin.renderBlock(node, ctx);
      }
    }

    const fallback = document.createElement("p");
    fallback.textContent = `Unsupported block node: ${node.type}`;
    return fallback;
  }

  private renderInline(node: RichTextInlineNode): Node {
    switch (node.type) {
      case "text": {
        const span = document.createElement("span");
        span.textContent = node.text;
        this.applyMarks(span, node.marks);
        return span;
      }

      case "link": {
        const a = document.createElement("a");
        a.href = node.href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        this.applyMarks(a, node.marks);
        node.children.forEach((child) => a.appendChild(this.renderInline(child)));
        return a;
      }

      default:
        return document.createTextNode("");
    }
  }

  private applyMarks(el: HTMLElement, marks?: TextMarks): void {
    if (!marks) return;
    if (marks.bold) el.style.fontWeight = "700";
    if (marks.italic) el.style.fontStyle = "italic";
    if (marks.underline) el.style.textDecoration = "underline";
    if (marks.color) el.style.color = marks.color;
  }
}
