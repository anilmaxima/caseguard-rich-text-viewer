import { RichTextViewerState } from "./rich-text-viewer-state";

export class RichTextViewer {
    private container: HTMLElement;
  
    constructor(container: HTMLElement) {
      this.container = container;
    }
  
    setState(state: RichTextViewerState): void {
      this.container.innerHTML = state.text;
    }
  }