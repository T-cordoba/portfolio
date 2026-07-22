import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { getBrandIcon } from './brand-icon-registry';

/**
 * Renders a single brand glyph as inline SVG. Size is controlled by the parent
 * via `font-size` (the SVG scales to 1em). Colour is either the official brand
 * colour (`colored`) or inherits `currentColor`.
 */
@Component({
  selector: 'app-brand-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (icon(); as def) {
      <svg
        viewBox="0 0 24 24"
        [attr.fill]="fill()"
        role="img"
        [attr.aria-hidden]="ariaHidden()"
        [attr.aria-label]="ariaHidden() ? null : def.title"
      >
        <path [attr.d]="def.path" />
      </svg>
    }
  `,
  styles: [
    `
      /* Size and optical offset come from custom properties so a *host*
         component can set them even when the icon is projected content —
         scoped selectors cannot reach across projection, custom properties
         inherit straight through it. */
      :host {
        display: inline-flex;
        width: var(--icon-size, 1em);
        height: var(--icon-size, 1em);
        line-height: 0;
        transform: translateY(var(--icon-optical-shift, 0));
      }
      svg {
        width: 100%;
        height: 100%;
      }
    `,
  ],
})
export class BrandIcon {
  /** Registry key of the brand icon to render. */
  readonly name = input.required<string>();
  /** When true, paint with the official brand colour; otherwise currentColor. */
  readonly colored = input(false);
  /** When true (default), the glyph is decorative and hidden from assistive tech. */
  readonly decorative = input(true);

  protected readonly icon = computed(() => getBrandIcon(this.name()));
  protected readonly fill = computed(() => {
    if (!this.colored()) {
      return 'currentColor';
    }
    const hex = this.icon()?.hex;
    if (!hex) {
      return 'currentColor';
    }
    // Near-black brand marks (Vercel, Next.js, Cursor, Angular…) would vanish
    // on the dark polymer, so render those in the primary text colour instead.
    return isDarkColor(hex) ? 'var(--color-text-primary)' : hex;
  });
  protected readonly ariaHidden = computed(() => this.decorative());
}

/** Perceived-luminance check for `#rrggbb` colours (Rec. 709 weights). */
function isDarkColor(hex: string): boolean {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance < 0.22;
}
