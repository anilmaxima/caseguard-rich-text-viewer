export type TextMarks = {
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  color?: string;
};

export type RichTextTextNode = {
  type: "text";
  text: string;
  marks?: TextMarks;
};

export type RichTextLinkNode = {
  type: "link";
  href: string;
  children: RichTextInlineNode[];
  marks?: TextMarks;
};

export type RichTextInlineNode = RichTextTextNode | RichTextLinkNode;

export type RichTextParagraphNode = {
  type: "paragraph";
  children: RichTextInlineNode[];
  marks?: TextMarks;
};

export type RichTextHeadingNode = {
  type: "heading";
  level: 1 | 2 | 3;
  children: RichTextInlineNode[];
  marks?: TextMarks;
};

export type RichTextListItemNode = {
  type: "listItem";
  children: RichTextInlineNode[];
  marks?: TextMarks;
};

export type RichTextListNode = {
  type: "list";
  ordered: boolean;
  items: RichTextListItemNode[];
  marks?: TextMarks;
};

/**
 * Plugin block nodes: plugins define their own shape.
 * We keep them as a permissive record.
 */
export type RichTextPluginBlockNode = {
  type: string;
  [key: string]: unknown;
};

export type RichTextBlockNode =
  | RichTextParagraphNode
  | RichTextHeadingNode
  | RichTextListNode
  | RichTextPluginBlockNode;

export type RichTextDocument = {
  type: "doc";
  children: RichTextBlockNode[];
};

export type RichTextViewerState = {
  document: RichTextDocument;
};
