export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface ProductData {
  id: string;
  name: string;
  category: string;
  description: string;
  keyFeatures: string[];
  colorPalette: ColorSwatch[];
  materials: string[];
  tagline: string;
  vibe: string;
  masterImageUrl?: string;
  masterImageBase64?: string;
  masterPrompt?: string;
  createdAt: number;
}

export type MediumType =
  | 'billboard'
  | 'newspaper'
  | 'social_post'
  | 'magazine_spread'
  | 'bus_shelter'
  | 'subway_poster'
  | 'storefront_window'
  | 'unboxing_packaging'
  | 'custom';

export type AspectRatioType = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

export interface MediumConfig {
  id: string;
  type: MediumType;
  title: string;
  badge: string;
  category: 'outdoor' | 'print' | 'digital' | 'retail' | 'packaging' | 'custom';
  aspectRatio: AspectRatioType;
  iconName: string;
  description: string;
  promptGuidance: string;
  customPrompt?: string;
  renderedImageUrl?: string;
  renderedAt?: number;
  status: 'idle' | 'generating' | 'success' | 'error';
  error?: string;
}

export interface BrandCampaign {
  id: string;
  product: ProductData;
  mediums: MediumConfig[];
  updatedAt: number;
}

export interface RefineProductResponse {
  name: string;
  category: string;
  description: string;
  tagline: string;
  keyFeatures: string[];
  materials: string[];
  colorPalette: ColorSwatch[];
  vibe: string;
  masterPrompt: string;
}
