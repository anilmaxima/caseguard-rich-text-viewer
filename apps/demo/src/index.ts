import { RichTextViewer } from "rtv";
import type { RichTextViewerState, RichTextDocument } from "rtv";
import { codeBlockPlugin } from "./codeblockplugin";
import { calloutPlugin } from "./calloutplugin";
import { quotePlugin } from "./quoteplugin";



const viewerContainer = document.getElementById("viewer") as HTMLElement;
const input = document.getElementById("json-input") as HTMLTextAreaElement;

const viewer = new RichTextViewer(viewerContainer);
viewer.registerPlugin(codeBlockPlugin);
viewer.registerPlugin(calloutPlugin);
viewer.registerPlugin(quotePlugin);



const renderFromJson = (raw: string) => {
  try {
    const doc = JSON.parse(raw) as RichTextDocument;

    const state: RichTextViewerState = { document: doc };
    viewer.setState(state);
  } catch {
    viewer.setState({
      document: {
        type: "doc",
        children: [
          {
            type: "paragraph",
            children: [{ type: "text", text: "Invalid JSON. Please fix the left pane." }],
          },
        ],
      },
    });
  }
};

input.addEventListener("input", () => {
  renderFromJson(input.value);
});

// ✅ Default example (so right side shows immediately)
const example: RichTextDocument = {
  type: "doc",
  children: [
    {
      type: "heading",
      level: 1,
      children: [{ type: "text", text: "Rich Text Viewer Demo" }],
    },
    {
      type: "heading",
      level: 2,
      children: [{ type: "text", text: "Headings, Links, Lists, Styling, Plugins" }],
    },
    {
      type: "heading",
      level: 3,
      children: [{ type: "text", text: "All features in one input" }],
    },

    {
      type: "paragraph",
      children: [
        { type: "text", text: "This paragraph includes " },
        { type: "text", text: "bold", marks: { bold: true } },
        { type: "text", text: ", " },
        { type: "text", text: "italic", marks: { italic: true } },
        { type: "text", text: ", " },
        { type: "text", text: "underlined", marks: { underline: true } },
        { type: "text", text: ", and " },
        { type: "text", text: "colored text", marks: { color: "#d12c2c" } },
        { type: "text", text: ". Also an embedded " },
        {
          type: "link",
          href: "https://www.youtube.com/watch?v=Bsdq_HMj8vM",
          marks: { color: "#0a8a2a", underline: true },
          children: [{ type: "text", text: "youtube video" }],
        },
        { type: "text", text: "." },
      ],
    },
    {
    type: "paragraph",
    children: [
      { type: "text", text: " Also some link in blelow " }
    ]
  },
    {
      type: "paragraph",
      children: [
        {
          type: "link",
          href: "https://caseguard.com/",
          children: [{ type: "text", text: "CaseGuard" }],
        },
      ],
    },

    {
      type: "list",
      ordered: false,
      items: [
        {
          type: "listItem",
          marks: { bold: true },
          children: [{ type: "text", text: "Bold bullet list item" }],
        },
        {
          type: "listItem",
          children: [
            { type: "text", text: "You can find me in here: " },
            {
              type: "link",
              href: "https://www.linkedin.com/in/anilbasha/",
              marks: { color: "#0057ff", underline: true },
              children: [{ type: "text", text: "Linkedin" }],
            },
          ],
        },
      ],
    },

    {
      type: "list",
      ordered: true,
      items: [
        { type: "listItem", children: [{ type: "text", text: "First ordered item" }] },
        { type: "listItem", children: [{ type: "text", text: "Second ordered item" }] },
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "Warning",
      text: "This is a bonus Callout plugin block rendered from the demo app."
    },
    {
      type: "quote",
      text: "Be kind and yourself in your peak",
      author: "anil basha"
    },

    {
      type: "codeBlock",
      code:
        "function hello(name) {\n" +
        "  console.log('Hello ' + name);\n" +
        "}\n\n" +
        "hello('CaseGuard');\n\n" +
        "// long line for horizontal scroll -> xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\n",
    },
  ],
  
};


input.value = JSON.stringify(example, null, 2);
renderFromJson(input.value);
