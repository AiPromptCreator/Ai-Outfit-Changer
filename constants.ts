// Fix: Provide concrete constant definitions and exports.
import type { Model, ClothingCategory, BackgroundOption } from './types';

export const DEFAULT_MODEL: Model = {
  id: 'preset-1',
  name: 'Default Model',
  src: 'https://assets.aj-cdn.com/v2-virtual-try-on/models/model-1.png',
};

export const PRESET_MODELS: Model[] = [
  { id: 'preset-1', name: 'Default Model', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/models/model-1.png' },
  { id: 'preset-2', name: 'Model 2', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/models/model-2.png' },
  { id: 'preset-3', name: 'Model 3', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/models/model-3.png' },
  { id: 'preset-4', name: 'Model 4', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/models/model-4.png' },
];

export const BACKGROUND_OPTIONS: BackgroundOption[] = [
  { id: 'color-white', type: 'color', value: '#FFFFFF', name: 'White' },
  { id: 'color-gray', type: 'color', value: '#F3F4F6', name: 'Light Gray' },
  { id: 'color-black', type: 'color', value: '#111827', name: 'Black' },
  { id: 'image-studio', type: 'image', value: 'https://assets.aj-cdn.com/v2-virtual-try-on/backgrounds/background-studio.png', name: 'Studio' },
  { id: 'image-cafe', type: 'image', value: 'https://assets.aj-cdn.com/v2-virtual-try-on/backgrounds/background-cafe.png', name: 'Cafe' },
  { id: 'image-outdoors', type: 'image', value: 'https://assets.aj-cdn.com/v2-virtual-try-on/backgrounds/background-outdoors.png', name: 'Outdoors' },
];

export const CLOTHING_ITEMS: ClothingCategory[] = [
  {
    id: 1,
    title: 'Tops',
    type: 'top',
    items: [
      { id: 1, name: 'White Knit Top', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/clothing/top-1.png', type: 'top', source: 'Shopee', productUrl: '#' },
      { id: 2, name: 'Striped Tee', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/clothing/top-2.png', type: 'top', source: 'Tokopedia', productUrl: '#' },
      { id: 3, name: 'Satin Blouse', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/clothing/top-3.png', type: 'top', source: 'TikTok Shop', productUrl: '#' },
    ],
  },
  {
    id: 2,
    title: 'Outerwear',
    type: 'outerwear',
    items: [
      { id: 4, name: 'Leather Jacket', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/clothing/outerwear-1.png', type: 'outerwear', source: 'Tokopedia', productUrl: '#' },
      { id: 5, name: 'Trench Coat', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/clothing/outerwear-2.png', type: 'outerwear', source: 'Shopee', productUrl: '#' },
    ],
  },
  {
    id: 3,
    title: 'Bottoms',
    type: 'bottom',
    items: [
      { id: 6, name: 'Ripped Jeans', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/clothing/bottom-1.png', type: 'bottom', source: 'TikTok Shop', productUrl: '#' },
      { id: 7, name: 'Black Skirt', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/clothing/bottom-2.png', type: 'bottom', source: 'Shopee', productUrl: '#' },
    ],
  },
    {
    id: 4,
    title: 'Shoes',
    type: 'shoes',
    items: [
      { id: 8, name: 'White Sneakers', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/clothing/shoes-1.png', type: 'shoes', source: 'Tokopedia', productUrl: '#' },
      { id: 9, name: 'Brown Boots', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/clothing/shoes-2.png', type: 'shoes', source: 'Shopee', productUrl: '#' },
    ],
  },
  {
    id: 5,
    title: 'Dresses',
    type: 'dress',
    items: [
      { id: 12, name: 'Floral Dress', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/clothing/dress-1.png', type: 'dress', source: 'TikTok Shop', productUrl: '#' },
    ],
  },
  {
    id: 6,
    title: 'Accessories',
    type: 'accessories',
    items: [
      { id: 10, name: 'Beanie', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/clothing/accessory-1.png', type: 'accessories', source: 'Shopee', productUrl: '#' },
      { id: 11, name: 'Sunglasses', src: 'https://assets.aj-cdn.com/v2-virtual-try-on/clothing/accessory-2.png', type: 'accessories', source: 'Tokopedia', productUrl: '#' },
    ],
  },
];