import type { RichTextViewerPlugin } from "rtv";

type CalloutVariant = "info" | "warning" | "success" | "error";

type CalloutNode = {
  type: "callout";
  variant: CalloutVariant;
  title?: string;
  text: string;
};

export const calloutPlugin: RichTextViewerPlugin = {
  name: "calloutPlugin",

  canRenderBlock(node): boolean {
    return node.type === "callout";
  },

  renderBlock(node): HTMLElement {
    const n = node as unknown as CalloutNode;

    const wrapper = document.createElement("div");
    wrapper.className = `rtv-callout rtv-callout--${n.variant}`;

    if (n.title) {
      const title = document.createElement("div");
      title.className = "rtv-callout__title";
      title.textContent = n.title;
      wrapper.appendChild(title);
    }

    const body = document.createElement("div");
    body.className = "rtv-callout__body";
    body.textContent = n.text;
    wrapper.appendChild(body);

    return wrapper;
  },

  styles: `
    .rtv-callout {
      border-left: 6px solid;
      padding: 12px 12px;
      margin: 0 0 12px 0;
      border-radius: 8px;
      box-sizing: border-box;
    }

    .rtv-callout__title {
      font-weight: 700;
      margin-bottom: 6px;
    }

    .rtv-callout--info {
      border-color: #2b6cb0;
      background: rgba(43, 108, 176, 0.10);
    }

    .rtv-callout--warning {
      border-color: #b7791f;
      background: rgba(183, 121, 31, 0.12);
    }

    .rtv-callout--success {
      border-color: #2f855a;
      background: rgba(47, 133, 90, 0.12);
    }

    .rtv-callout--error {
      border-color: #c53030;
      background: rgba(197, 48, 48, 0.12);
    }
  `,
};
