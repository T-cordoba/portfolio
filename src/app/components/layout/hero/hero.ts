import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { PERSONAL, RESUME, SOCIAL_LINKS, TAGLINES } from '../../../data/site-content';
import { Button } from '../../../shared/button/button';
import { BrandIcon } from '../../../shared/icons/brand-icon';
import { UiIcon } from '../../../shared/icons/ui-icon';
import { ToastService } from '../../../shared/toast/toast.service';

/** Typing cadence, in milliseconds. */
const TYPE_STEP = 52;
const DELETE_STEP = 26;
/** How long a finished phrase stays on screen before it is erased. */
const HOLD = 1900;
/** Beat between erasing a phrase and typing the next one. */
const GAP = 420;

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button, BrandIcon, UiIcon],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly personal = PERSONAL;
  protected readonly resume = RESUME;
  protected readonly github = SOCIAL_LINKS.github;
  protected readonly linkedin = SOCIAL_LINKS.linkedin;

  /** Currently visible slice of the active tagline. */
  protected readonly typed = signal(TAGLINES[0]);
  /** True only while characters are being added — pauses the caret blink. */
  protected readonly isTyping = signal(false);
  /** The longest phrase, rendered invisibly to reserve the tagline's height. */
  protected readonly longestTagline = TAGLINES.reduce((longest, phrase) =>
    phrase.length > longest.length ? phrase : longest,
  );

  private readonly toasts = inject(ToastService);
  private readonly destroyRef = inject(DestroyRef);
  private timer?: ReturnType<typeof setTimeout>;
  private phraseIndex = 0;
  private reducedMotion = false;

  constructor() {
    afterNextRender(() => {
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Under reduced motion the first (strongest) phrase simply stays put.
      if (!this.reducedMotion) {
        this.typed.set('');
        this.schedule(() => this.type(), GAP);
      }
    });

    this.destroyRef.onDestroy(() => clearTimeout(this.timer));
  }

  protected scrollToNext(): void {
    document.getElementById('about')?.scrollIntoView({
      behavior: this.reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  /** The CV is not published yet; explain that instead of a dead download. */
  protected downloadResume(): void {
    this.toasts.show('CV coming soon — it is not published yet.');
  }

  // --- Typing loop -----------------------------------------------------------
  // A timeout chain rather than an interval: each phase has its own cadence,
  // and a single pending timer is trivial to cancel on destroy.

  private type(): void {
    const phrase = TAGLINES[this.phraseIndex];
    const next = phrase.slice(0, this.typed().length + 1);

    this.isTyping.set(true);
    this.typed.set(next);

    if (next.length === phrase.length) {
      this.isTyping.set(false);
      this.schedule(() => this.erase(), HOLD);
      return;
    }

    this.schedule(() => this.type(), TYPE_STEP);
  }

  private erase(): void {
    const current = this.typed();

    if (current.length === 0) {
      this.phraseIndex = (this.phraseIndex + 1) % TAGLINES.length;
      this.schedule(() => this.type(), GAP);
      return;
    }

    this.typed.set(current.slice(0, -1));
    this.schedule(() => this.erase(), DELETE_STEP);
  }

  private schedule(step: () => void, delay: number): void {
    clearTimeout(this.timer);
    this.timer = setTimeout(step, delay);
  }
}
