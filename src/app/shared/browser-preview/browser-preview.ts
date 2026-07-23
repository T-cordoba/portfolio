import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-browser-preview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './browser-preview.html',
  styleUrl: './browser-preview.scss',
})
export class BrowserPreview {
  readonly url = input.required<string>();
  readonly href = input<string>();
  readonly imageSrc = input.required<string>();
  readonly imageAlt = input.required<string>();
  readonly linkLabel = input<string>();
}
