import type { RichTextViewerPlugin } from "rtv";

type QuoteNode = {
  type: "quote";
  text: string;
  author?: string;
};

export const quotePlugin: RichTextViewerPlugin = {
  name: "quotePlugin",

  canRenderBlock(node): boolean {
    return node.type === "quote";
  },

  renderBlock(node): HTMLElement {
    const n = node as unknown as QuoteNode;

    const wrapper = document.createElement("blockquote");
    wrapper.className = "rtv-quote";

    const text = document.createElement("div");
    text.className = "rtv-quote__text";
    text.textContent = n.text;
    wrapper.appendChild(text);

    if (n.author) {
      const author = document.createElement("div");
      author.className = "rtv-quote__author";
      author.textContent = `— ${n.author}`;
      wrapper.appendChild(author);
    }

    return wrapper;
  },

  styles: `
    .rtv-quote {
      margin: 0 0 12px 0;
      padding: 10px 12px;
      border-left: 4px solid #555;
      background: rgba(0, 0, 0, 0.06);
      border-radius: 8px;
      box-sizing: border-box;
    }
    .rtv-quote__text {
      font-style: italic;
    }
    .rtv-quote__author {
      margin-top: 6px;
      font-size: 12px;
      opacity: 0.85;
    }
  `,
};
