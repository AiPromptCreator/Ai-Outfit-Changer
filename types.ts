// Fix: Provide concrete type definitions and exports.
export interface Model {
  id: string | number;
  name: string;
  src: string;
}

export type ClothingType = 'top' | 'bottom' | 'outerwear' | 'shoes' | 'accessories' | 'dress';

export interface ClothingItem {
  id: number;
  name: string;
  src: string;
  type: ClothingType;
  source?: string;
  productUrl?: string;
}

export interface ClothingCategory {
  id: number;
  title: string;
  type: ClothingType;
  items: ClothingItem[];
  isUserDefined?: boolean;
}

export type BackgroundType = 'original' | 'color' | 'image';

export interface BackgroundOption {
  id: string;
  type: BackgroundType;
  value: string; // URL for image, hex for color
  name: string;
}

export interface SelectedBackground {
  type: BackgroundType | 'upload';
  value: string; // URL, hex, or base64 data URL
}