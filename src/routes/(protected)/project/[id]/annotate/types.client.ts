// Base
export enum AnnotationState {
    Passive = 'passive',
    Focused = 'focused',
    Selected = 'selected',
    Editing = 'editing',
    Moving = 'moving',
    Resizing = 'resizing',
}

export enum CodeType {
    Planning = 'Planning',
    Building = 'Building',
    Electrical = 'Electrical',
    Mechanical = 'Mechanical',
    Plumbing = 'Plumbing',
    Green = 'Green',
    Fire = 'Fire',
    Other = 'Other',
}

export enum ToolType {
    None = 'None',
    Text = 'Text',
    Image = 'Image',
}

export interface AnnotationBase {
    author: string;
    id: string;
    type: string;
    state: AnnotationState;
    pageNum: number;
    code: CodeType;
    x: number;
    y: number;
    width: number;
    height: number;
}

// Text 
export interface TextAnnotation extends AnnotationBase {
    type: 'text';
    text: string;
    fontSize: number;
    fontFamily: string;
};
export function isTextAnnotation(annotation: AnnotationBase): annotation is TextAnnotation {
    return annotation.type === 'text';
}