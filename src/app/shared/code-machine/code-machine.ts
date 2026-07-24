import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import {
  CHAR_TO_KEY,
  CODE_TOKENS,
  CodeToken,
  KEY_ROWS,
} from './code-machine.data';

interface PlacedKey {
  readonly id: string;
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly cx: number; // label anchor, key centre
  readonly cy: number;
}

// SVG user-space geometry. The keyboard is generated from KEY_ROWS; the monitor
// is authored directly in the template. Screen rect: x=200 y=30 w=624 h=248.
const PITCH = 46;
const GAP = 6;
const PAD = 18;
const KEY_H = 40;
const BOARD_TOP = 352;
const BOARD_LEFT = 152;

// Typing progress is mapped directly from the machine's own position: it starts
// when the top edge reaches START of the viewport height and completes at END.
const START = 1.0;
const END = 0.2;

// The pressed key is released this long after the queue drains and the scroll
// stops changing.
const RELEASE_MS = 500;

// A coarse scroll (a wheel notch jumping several lines) advances the text by
// many characters at once. The keys those characters skipped are replayed one
// by one at this cadence, so every press between the old and new position shows
// instead of only the last.
const STEP_MS = 45;

// A very fast, sustained scroll outruns that replay; rather than fall ever
// further behind the text, the backlog is trimmed to the most recent this many.
const MAX_QUEUE = 16;

@Component({
  selector: 'app-code-machine',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './code-machine.html',
  styleUrl: './code-machine.scss',
})
export class CodeMachine {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  private readonly fullText = CODE_TOKENS.map((token) => token.text).join('');
  private readonly total = this.fullText.length;

  private readonly progress = signal(0);

  // The key currently held down: the character's key while typing forward,
  // 'backspace' while scrolling back, and null once the scroll rests.
  protected readonly activeKey = signal<string | null>(null);
  private idle: ReturnType<typeof setTimeout> | undefined;

  // Replay of the keys a coarse scroll skipped: `queue` holds the pending key
  // ids, `cursor` is the last character index already enqueued, `step` drains it.
  private readonly queue: string[] = [];
  private cursor = 0;
  private step: ReturnType<typeof setInterval> | undefined;

  protected readonly keys = this.placeKeys();

  protected readonly typed = computed<readonly CodeToken[]>(() => {
    const limit = Math.round(this.progress() * this.total);
    const out: CodeToken[] = [];
    let count = 0;
    for (const token of CODE_TOKENS) {
      if (count >= limit) break;
      const remaining = limit - count;
      if (token.text.length <= remaining) {
        out.push(token);
        count += token.text.length;
      } else {
        out.push({ text: token.text.slice(0, remaining), kind: token.kind });
        break;
      }
    }
    return out;
  });

  constructor() {
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.progress.set(1);
        return;
      }
      this.bindScroll();
    });
  }

  private bindScroll(): void {
    let frame = 0;
    const update = (): void => {
      frame = 0;
      const { top } = this.host.nativeElement.getBoundingClientRect();
      const start = window.innerHeight * START;
      const end = window.innerHeight * END;
      const value = (start - top) / (start - end);
      const next = Math.min(Math.max(value, 0), 1);
      const prev = this.progress();
      if (next !== prev) {
        this.progress.set(next);
        this.press(next > prev);
      }
    };
    const schedule = (): void => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    schedule();

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      clearTimeout(this.idle);
      clearInterval(this.step);
    });
  }

  // Enqueue every key crossed since the last frame - forward, each new
  // character's key; backward, one 'backspace' per removed character - then let
  // the stepper replay them so a coarse jump still plays each press in turn.
  private press(forward: boolean): void {
    const limit = Math.round(this.progress() * this.total);
    if (forward) {
      for (let i = this.cursor; i < limit; i++) {
        const key = CHAR_TO_KEY.get(this.fullText[i].toLowerCase());
        if (key) this.queue.push(key);
      }
    } else {
      for (let i = this.cursor; i > limit; i--) this.queue.push('backspace');
    }
    this.cursor = limit;

    if (this.queue.length > MAX_QUEUE) {
      this.queue.splice(0, this.queue.length - MAX_QUEUE);
    }
    clearTimeout(this.idle);
    this.drain();
  }

  // Flash the queued keys one at a time; when the queue empties, arm the idle
  // release that clears the last key once the scroll has also rested.
  private drain(): void {
    if (this.step) return;
    if (this.queue.length === 0) {
      this.armRelease();
      return;
    }
    const tick = (): void => {
      const key = this.queue.shift();
      if (key === undefined) {
        clearInterval(this.step);
        this.step = undefined;
        this.armRelease();
        return;
      }
      this.activeKey.set(key);
    };
    tick();
    this.step = setInterval(tick, STEP_MS);
  }

  private armRelease(): void {
    clearTimeout(this.idle);
    this.idle = setTimeout(() => this.activeKey.set(null), RELEASE_MS);
  }

  private placeKeys(): readonly PlacedKey[] {
    const keys: PlacedKey[] = [];
    const innerLeft = BOARD_LEFT + PAD;
    const innerTop = BOARD_TOP + PAD;

    KEY_ROWS.forEach((row, r) => {
      let x = innerLeft;
      const y = innerTop + r * PITCH;
      for (const key of row) {
        const units = key.w ?? 1;
        const w = units * PITCH - GAP;
        keys.push({
          id: key.id,
          label: key.label,
          x,
          y,
          w,
          h: KEY_H,
          cx: x + w / 2,
          cy: y + KEY_H / 2,
        });
        x += units * PITCH;
      }
    });

    return keys;
  }
}
