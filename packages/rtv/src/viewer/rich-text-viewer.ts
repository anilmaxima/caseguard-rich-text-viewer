export class RichTextViewer {
    private container: HTMLElement;
  
    constructor(container: HTMLElement) {
      this.container = container;
    }
  
    testRender(): void {
      this.container.innerHTML = "rich text viewer";
    }
  }