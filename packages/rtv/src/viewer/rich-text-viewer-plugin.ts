import type { RichTextInlineNode, TextMarks } from "./rich-text-viewer-state";

export type RichTextViewerPluginRenderContext = {
  renderInline(node: RichTextInlineNode): Node;
  applyMarks(el: HTMLElement, marks?: TextMarks): void;
  createElement<K extends keyof HTMLElementTagNameMap>(tag: K): HTMLElementTagNameMap[K];
};

export type RichTextViewerPlugin = {
  name: string;

  // Return true if this plugin can render the block node.
  canRenderBlock(node: { type: string }): boolean;

  // Render the block node into an HTMLElement.
  renderBlock(node: { type: string; [key: string]: unknown }, ctx: RichTextViewerPluginRenderContext): HTMLElement;

  // Optional: CSS to add inside the Shadow DOM for this plugin.
  styles?: string;
};
