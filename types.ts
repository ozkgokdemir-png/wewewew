// Fix: Provide full implementation for the types module.
export interface WallColor {
    name: string;
    hex: string;
}

export interface DesignStyle {
    id: string;
    label: string;
    prompt: string;
}

export interface RoomDimensions {
    width?: string;
    length?: string;
    height?: string;
}

export interface ImageData {
    file: File;
    b64: string;
    mimeType: string;
}

export interface SavedDesign {
    id: string;
    timestamp: number;
    originalImage: ImageData;
    generatedImageB64: string;
    style: DesignStyle;
    prompt: string;
}
