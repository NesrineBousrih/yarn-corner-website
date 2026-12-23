import type { Localized } from '../i18n';

export type ImageFit = 'cover' | 'contain';

/**
 * A photo, relative to /public: either just its path, or an object to frame
 * that one photo differently, e.g. { src: '…/product-4.jpg', fit: 'contain' } for a collage.
 */
export type ProductImage = string | { src: string; fit?: ImageFit; position?: string };

export interface ProductColor {
  id: string;
  /** Name shown to customers and in the order message, in every language. */
  name: Localized;
  /** Swatch shown in the color selector (approximate). Any CSS background works, gradients included. */
  swatch: string;
  /** Photos for this color, relative to /public. Falls back to the product photos. */
  images?: ProductImage[];
  /** Description for this color when it differs from the product's (e.g. a different set). */
  description?: Localized;
  /** Price in DT for this color when it differs from the product's price. */
  price?: number;
}

export interface ProductOptionChoice {
  id: string;
  label: Localized;
  /** Full price in DT when this choice is selected. */
  price: number;
  /**
   * Photos for this choice (e.g. a different shape). When set, they replace the color/product
   * photos and picking this choice goes back to the first photo.
   */
  images?: ProductImage[];
}

export interface ProductOption {
  /** e.g. "Shoulder strap" or "Shape" */
  label: Localized;
  choices: ProductOptionChoice[];
}

/** Category ids never change; their labels are translated in src/i18n. */
export type ProductCategory = 'clutches' | 'bags' | 'accessories' | 'baby';

export interface Product {
  id: string;
  name: Localized;
  category: ProductCategory;
  description: Localized;
  /**
   * Price in DT. Leave it out (undefined) to show "Price on request".
   * If `option` is set, the selected choice's price is used instead.
   */
  price?: number;
  /** Photos, relative to /public. Two or more show a small gallery on the card. */
  images?: ProductImage[];
  /**
   * Optional photo framing (CSS object-position), e.g. "center 40%" to show
   * a bit more of the top. Defaults to "center".
   */
  imagePosition?: string;
  /**
   * Default framing for this product's photos. 'cover' (default) fills the frame and may crop
   * the edges; 'contain' shows the whole photo on the soft pink background (e.g. for a collage).
   * A single photo can override it: { src, fit }.
   */
  imageFit?: ImageFit;
  /** One color = shown as info. Several colors = customer picks one, and the photo follows. */
  colors?: ProductColor[];
  /** A choice that changes the price (e.g. with / without strap). */
  option?: ProductOption;
}
