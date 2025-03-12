import { RichTextViewer } from 'rtv';

const container = document.getElementById('viewer');

const viewer = new RichTextViewer(container);

viewer.testRender();