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

/**
 * Sticky top navigation rendered as a floating polymer bar.
 *
 * It has two shapes that it fluidly expands between:
 *  - **Compact** (while the hero is on screen): a content-hugging pill, centred,
 *    with no brandmark — just the links.
 *  - **Expanded** (once the hero scrolls away): the full-width bar with the
 *    brandmark on the left and the links on the right.
 *
 * The transition is a real expansion: the grid's spacer track grows from `0fr`
 * to `1fr` (pushing the links across), the bar's `max-width` grows, and the
 * brandmark scales in — driven by interpolating `grid-template-columns`.
 *
 * The active section is marked by a single shared background that *slides*
 * between links, rather than a highlight that blinks from one link to the next.
 */
@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrandIcon, UiIcon, LanguageSwitch],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  host: {
    // Measured widths feed the tracks the bar animates between.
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
  /** Measured width the compact pill needs to hug its content (px). */
  protected readonly compactWidth = signal<number | null>(null);
  /** Measured width of the expanded brandmark (badge + name/role), px. */
  protected readonly brandmarkWidth = signal<number | null>(null);
  /** Placement of the sliding active background; `null` until first measured. */
  protected readonly indicator = signal<IndicatorBox | null>(null);

  private readonly viewportState = inject(ViewportStateService);
  /** True while the hero is on screen — collapses the bar to its compact pill. */
  protected readonly isCompact = this.viewportState.heroMostlyVisible;
  /** Below the `tablet` breakpoint, where the bar switches to the mobile shape. */
  protected readonly isMobile = signal(false);

  /**
   * Compact hides the brandmark entirely on desktop, but on mobile the badge
   * stays on screen (floating in the corner) — so it must stay reachable.
   */
  protected readonly brandmarkHidden = computed(() => this.isCompact() && !this.isMobile());

  private readonly linksRef = viewChild<ElementRef<HTMLElement>>('links');
  private readonly brandmarkRef = viewChild<ElementRef<HTMLElement>>('brandmark');
  private readonly menuRef = viewChild<ElementRef<HTMLElement>>('menu');
  private readonly menuLinks = viewChildren<ElementRef<HTMLElement>>('menuLink');
  private readonly destroyRef = inject(DestroyRef);

  /** Bumped whenever something that can move the links has settled. */
  private readonly layoutVersion = signal(0);

  /** Set once the view exists; re-runs the width measurement on demand. */
  private remeasure?: () => void;

  constructor() {
    // Re-place the indicator whenever the active link changes or the layout
    // settles. Reads geometry only, so running inside an effect is safe.
    effect(() => {
      this.activeSection();
      this.layoutVersion();
      this.placeIndicator();
    });

    // Translated labels are a different width, which moves both the links and
    // the compact pill that hugs them — so a language change is a layout change.
    // Deferred a frame: the effect runs before the new labels are in the DOM,
    // and measuring the old text would just re-apply the old widths.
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

  /** Mirrors the `tablet` breakpoint from `_mixins.scss` — keep the two in sync. */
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

  /** Highlight the link for whichever section is currently in view. */
  private trackActiveSection(): void {
    const sections = this.items
      .map((sectionId) => document.getElementById(sectionId))
      .filter((element): element is HTMLElement => element !== null);

    if (!('IntersectionObserver' in window) || sections.length === 0) {
      return;
    }

    // The observer only decides *when* to re-evaluate, never what won.
    //
    // Reading the entries directly is the obvious version and it is wrong: a
    // batch is a set of snapshots taken when the crossing was observed, in no
    // guaranteed order and possibly already stale by the time the callback
    // runs. Scrolling fast delivers the section being left and the one being
    // entered together, so `the last intersecting entry` could be the one just
    // left — and the pill stayed a section behind.
    const observer = new IntersectionObserver(() => this.resolveActiveSection(sections), {
      rootMargin: '-45% 0px -45% 0px',
      threshold: 0,
    });

    sections.forEach((section) => observer.observe(section));
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  /**
   * Pick the section nearest the viewport's midline, measured live.
   *
   * Resolving from current geometry rather than from the callback's snapshots
   * makes the result independent of batch order and of how fast the page moved.
   * It also covers a fling that carries a section clean through the band
   * without it ever being sampled as intersecting: there is always a nearest
   * section, so the pill can never be left pointing at nothing.
   */
  private resolveActiveSection(sections: readonly HTMLElement[]): void {
    const midline = window.innerHeight / 2;
    let winner: HTMLElement | null = null;
    let shortest = Infinity;

    for (const section of sections) {
      const { top, bottom } = section.getBoundingClientRect();
      // Zero while the section spans the midline — true for exactly one of
      // them, since sections do not overlap.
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

  /**
   * Measure the active link's box relative to the list, so the shared
   * background can be translated onto it. `offsetLeft/Top` are used instead of
   * bounding rects because they are already expressed in the list's coordinate
   * space and are unaffected by the bar's in-flight expansion transform.
   */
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

  /**
   * Measure the intrinsic widths that drive the bar's animated tracks:
   *  - the links width, so the compact pill hugs them exactly;
   *  - the brandmark width, so the expanded left track fits badge + name/role.
   *
   * `scrollWidth` reports intrinsic content width regardless of the current
   * (possibly collapsed) track size, avoiding a feedback loop. Re-measured on
   * resize and after web fonts settle, since both change rendered widths.
   */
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

      // The links may have shifted; re-place the indicator on the same beat.
      this.layoutVersion.update((version) => version + 1);
    };

    this.remeasure = measure;
    measure();
    window.addEventListener('resize', measure, { passive: true });
    document.fonts?.ready.then(measure);
    this.destroyRef.onDestroy(() => window.removeEventListener('resize', measure));
  }
}

/** Build a two-letter monogram from the first and last name parts. */
function deriveInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  const first = parts.at(0)?.charAt(0) ?? '';
  const last = parts.length > 1 ? (parts.at(-1)?.charAt(0) ?? '') : '';
  return (first + last).toUpperCase();
}
