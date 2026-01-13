import type { RichTextViewerPlugin } from "rtv";

type CodeBlockNode = {
  type: "codeBlock";
  code: string;
};

export const codeBlockPlugin: RichTextViewerPlugin = {
  name: "codeBlockPlugin",

  canRenderBlock(node): boolean {
    return node.type === "codeBlock";
  },

  renderBlock(node): HTMLElement {
    const n = node as unknown as CodeBlockNode;

    const wrapper = document.createElement("div");
    wrapper.className = "rtv-codeblock";

    const pre = document.createElement("pre");
    pre.textContent = n.code;

    wrapper.appendChild(pre);
    return wrapper;
  },

  // PDF requirements: different background, green text, fixed size, scroll, no wrap, monospace
  styles: `
    .rtv-codeblock {
      width: 520px;
      height: 180px;
      overflow: auto;             /* horizontal + vertical scroll */
      background: #111;           /* different background */
      border-radius: 8px;
      padding: 12px;
      margin: 0 0 12px 0;
      box-sizing: border-box;
    }
    .rtv-codeblock pre {
      margin: 0;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
      color: #00ff00;             /* always green */
      white-space: pre;           /* no wrapping */
    }
  `,
};
