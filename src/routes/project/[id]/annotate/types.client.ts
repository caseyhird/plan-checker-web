// Base
export enum AnnotationState {
    Passive = 'passive',
    Focused = 'focused',
    Selected = 'selected',
    Editing = 'editing',
    Moving = 'moving',
    Resizing = 'resizing',
}

export interface AnnotationBase {
    id: string;
    type: string;
    state: AnnotationState;
    pageNum: number;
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