import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * A premium desktop-browser mockup: a polymer monitor bezel wrapping a chrome
 * bar (window controls + address pill) and a recessed screen showing a preview
 * image. Designed to feel like a physical display, not a floating screenshot.
 */
@Component({
  selector: 'app-browser-preview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './browser-preview.html',
  styleUrl: './browser-preview.scss',
})
export class BrowserPreview {
  readonly url = input.required<string>();
  /** Optional destination; when set, the address bar becomes a real link. */
  readonly href = input<string>();
  readonly imageSrc = input.required<string>();
  readonly imageAlt = input.required<string>();
  /** Accessible label for the address bar when `href` makes it a real link. */
  readonly linkLabel = input<string>();
}
