import { BRAND_ICON_DATA, BrandIconDefinition } from './brand-icon-data.generated';
import { CUSTOM_BRAND_ICON_DATA } from './brand-icon-data.custom';

/** Complete brand icon registry: simple-icons data plus hand-added glyphs. */
export const BRAND_ICONS: Record<string, BrandIconDefinition> = {
  ...BRAND_ICON_DATA,
  ...CUSTOM_BRAND_ICON_DATA,
};

export function getBrandIcon(name: string): BrandIconDefinition | undefined {
  return BRAND_ICONS[name];
}

export type { BrandIconDefinition };
