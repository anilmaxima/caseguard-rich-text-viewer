import { RichTextViewer } from 'rtv';
import { RichTextViewerState } from 'rtv';

const parseRichTextViewerState = (input: string, viewer: RichTextViewer) => {
    const state : RichTextViewerState = {
        text: input
    };

    viewer.setState(state);
}

const container = document.getElementById('viewer') as HTMLElement;

const viewer = new RichTextViewer(container);

const json_input = document.getElementById('json-input') as HTMLElement;

json_input.addEventListener('input', (e) => parseRichTextViewerState((e as any).target.value, viewer));