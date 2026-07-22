import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { NAVIGATION_ITEMS, PERSONAL, SOCIAL_LINKS } from '../../../data/site-content';
import { BrandIcon } from '../../../shared/icons/brand-icon';
import { UiIcon } from '../../../shared/icons/ui-icon';
import { LanguageSwitch } from '../../../shared/language-switch/language-switch';
import { LocaleService } from '../../../shared/locale.service';
import { SectionId } from '../../../models/section.model';
import { ViewportStateService } from '../../../shared/viewport-state.service';

/** Geometry of the sliding active-link background, relative to the menu list. */
interface IndicatorBox {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/** Fixed top bar; expands between a compact pill and the full-width shape. */
@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrandIcon, UiIcon, LanguageSwitch],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  host: {
    '[style.--nav-compact-width.px]': 'compactWidth()',
    '[style.--nav-brandmark-width.px]': 'brandmarkWidth()',
  },
})
export class Navbar {
  protected readonly items = NAVIGATION_ITEMS;
  protected readonly github = SOCIAL_LINKS.github;
  protected readonly personal = PERSONAL;
  protected readonly initials = deriveInitials(PERSONAL.name);
  protected readonly copy = inject(LocaleService).copy;

  protected readonly activeSection = signal<SectionId>(NAVIGATION_ITEMS[0]);
  protected readonly isMenuOpen = signal(false);
  /** Width the compact pill needs to hug its content, in px. */
  protected readonly compactWidth = signal<number | null>(null);
  /** Width of the expanded brandmark (badge + name/role), in px. */
  protected readonly brandmarkWidth = signal<number | null>(null);
  /** `null` until first measured. */
  protected readonly indicator = signal<IndicatorBox | null>(null);

  private readonly viewportState = inject(ViewportStateService);
  protected readonly isCompact = this.viewportState.heroMostlyVisible;
  protected readonly isMobile = signal(false);

  /** On mobile the badge stays on screen while compact, so it stays reachable. */
  protected readonly brandmarkHidden = computed(() => this.isCompact() && !this.isMobile());

  private readonly linksRef = viewChild<ElementRef<HTMLElement>>('links');
  private readonly brandmarkRef = viewChild<ElementRef<HTMLElement>>('brandmark');
  private readonly menuRef = viewChild<ElementRef<HTMLElement>>('menu');
  private readonly menuLinks = viewChildren<ElementRef<HTMLElement>>('menuLink');
  private readonly destroyRef = inject(DestroyRef);

  /** Bumped whenever something that can move the links has settled. */
  private readonly layoutVersion = signal(0);

  private remeasure?: () => void;

  constructor() {
    effect(() => {
      this.activeSection();
      this.layoutVersion();
      this.placeIndicator();
    });

    // Translated labels change width. Deferred a frame, so the new labels are
    // in the DOM before anything is measured.
    effect(() => {
      this.copy();
      const measure = this.remeasure;
      if (measure) {
        requestAnimationFrame(measure);
      }
    });

    afterNextRender(() => {
      this.trackActiveSection();
      this.trackBreakpoint();
      this.measureWidths();
    });
  }

  /** Mirrors the `tablet` breakpoint in `_mixins.scss` — keep the two in sync. */
  private trackBreakpoint(): void {
    const mobile = window.matchMedia('(max-width: 900px)');
    const sync = () => this.isMobile.set(mobile.matches);

    sync();
    mobile.addEventListener('change', sync);
    this.destroyRef.onDestroy(() => mobile.removeEventListener('change', sync));
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  private trackActiveSection(): void {
    const sections = this.items
      .map((sectionId) => document.getElementById(sectionId))
      .filter((element): element is HTMLElement => element !== null);

    if (!('IntersectionObserver' in window) || sections.length === 0) {
      return;
    }

    // Only a trigger to re-evaluate; the entries themselves decide nothing.
    const observer = new IntersectionObserver(() => this.resolveActiveSection(sections), {
      rootMargin: '-45% 0px -45% 0px',
      threshold: 0,
    });

    sections.forEach((section) => observer.observe(section));
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  /** The section nearest the viewport's midline, measured live. */
  private resolveActiveSection(sections: readonly HTMLElement[]): void {
    const midline = window.innerHeight / 2;
    let winner: HTMLElement | null = null;
    let shortest = Infinity;

    for (const section of sections) {
      const { top, bottom } = section.getBoundingClientRect();
      // Zero while the section spans the midline; true for exactly one.
      const distance = top > midline ? top - midline : bottom < midline ? midline - bottom : 0;

      if (distance < shortest) {
        shortest = distance;
        winner = section;
      }
    }

    if (winner) {
      this.activeSection.set(winner.id as SectionId);
    }
  }

  /** Places the indicator using `offsetLeft/Top` — the list's own coordinate space. */
  private placeIndicator(): void {
    const menu = this.menuRef()?.nativeElement;
    const links = this.menuLinks();
    if (!menu || links.length === 0) {
      return;
    }

    const index = this.items.indexOf(this.activeSection());
    const element = links[index]?.nativeElement;
    if (!element || element.offsetWidth === 0) {
      return;
    }

    this.indicator.set({
      x: element.offsetLeft,
      y: element.offsetTop,
      width: element.offsetWidth,
      height: element.offsetHeight,
    });
  }

  /** Intrinsic widths driving the bar's animated tracks. `scrollWidth`, not layout width. */
  private measureWidths(): void {
    const BAR_HORIZONTAL_PADDING = 32; // 16px each side, matches the SCSS

    const measure = () => {
      const links = this.linksRef()?.nativeElement;
      const brandmark = this.brandmarkRef()?.nativeElement;
      if (!links || !brandmark) {
        return;
      }

      const linksWidth = Math.max(links.scrollWidth, links.offsetWidth);
      if (linksWidth > 0) {
        this.compactWidth.set(Math.ceil(linksWidth) + BAR_HORIZONTAL_PADDING);
      }

      const brandmarkWidth = Math.max(brandmark.scrollWidth, brandmark.offsetWidth);
      if (brandmarkWidth > 0) {
        this.brandmarkWidth.set(Math.ceil(brandmarkWidth) + 2);
      }

      this.layoutVersion.update((version) => version + 1);
    };

    this.remeasure = measure;
    measure();
    window.addEventListener('resize', measure, { passive: true });
    document.fonts?.ready.then(measure);
    this.destroyRef.onDestroy(() => window.removeEventListener('resize', measure));
  }
}

/** Two-letter monogram from the first and last name parts. */
function deriveInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  const first = parts.at(0)?.charAt(0) ?? '';
  const last = parts.length > 1 ? (parts.at(-1)?.charAt(0) ?? '') : '';
  return (first + last).toUpperCase();
}
