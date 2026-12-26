export type Category = {
  id: number;
  name: string;
  slug: string;
};

export type Product = {
  id: number;
  category_id: number | null;
  category_name?: string | null;
  category_slug?: string | null;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  compare_price: number | null;
  stock: number;
  image_url: string | null;
  image_urls?: string[] | string | null;
  material: string | null;
  plating: string | null;
  is_featured: number;
  is_active: number;
};

export type Charm = {
  id: number;
  name: string;
  emoji: string | null;
  svg_key: string;
  price: number;
  is_active?: number;
};

export type ChainDesignStyle = 'cable' | 'paperclip' | 'curb' | 'beaded' | 'herringbone' | 'rope';

export type Chain = {
  id: number;
  name: string;
  slug: string;
  base_price: number;
  extra_price: number;
  image_url: string | null;
  is_active: number;
  color_name: string;
  color_hex: string;
  design_style: ChainDesignStyle | string;
  sizes: string; // comma-separated e.g. "S,M,L"
  description: string | null;
};

export type JewelryMode = 'bracelet' | 'necklace' | 'bag_charm' | 'heart_phone_charm' | 'safety_pin_charm';

export type BraceletSizeCode = 'S' | 'M' | 'L';

export type PlacedCharmData = {
  svg_key: string;
  name: string;
  emoji?: string | null;
  price: number;
  a: number; // angle on bracelet arc [0.44 .. 2.7]
};

export type CustomBraceletData = {
  jewelryType?: JewelryMode;
  chainId: number | null;
  chainName: string;
  chainColor?: string;
  chainColorHex?: string;
  chainDesign?: string;
  chainImageUrl?: string | null;
  size: BraceletSizeCode;
  sizeLabel: string;
  sizeExtra?: number;
  placedCharms: PlacedCharmData[];
  charms: string[]; // svg_key list for backwards compatibility
};

export type HeroVideo = {
  id: number;
  url: string;
  sort_order: number;
  is_active: number;
};
