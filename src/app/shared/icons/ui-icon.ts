import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Names of the functional (stroke) UI icons this component can render. */
export type UiIconName =
  | 'copy'
  | 'check'
  | 'external-link'
  | 'arrow-up-right'
  | 'mail'
  | 'menu'
  | 'close'
  | 'info'
  | 'download'
  | 'arrow-down'
  | 'lock';

/** Functional line icons: Lucide-style, 24px grid, stroked with `currentColor`. */
@Component({
  selector: 'app-ui-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      @switch (name()) {
        @case ('copy') {
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        }
        @case ('check') {
          <path d="M20 6 9 17l-5-5" />
        }
        @case ('external-link') {
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        }
        @case ('arrow-up-right') {
          <path d="M7 7h10v10" />
          <path d="M7 17 17 7" />
        }
        @case ('mail') {
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        }
        @case ('menu') {
          <path d="M4 12h16" />
          <path d="M4 6h16" />
          <path d="M4 18h16" />
        }
        @case ('close') {
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        }
        @case ('info') {
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        }
        @case ('download') {
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <path d="M7 10l5 5 5-5" />
          <path d="M12 15V3" />
        }
        @case ('arrow-down') {
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        }
        @case ('lock') {
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        }
      }
    </svg>
  `,
  styles: [
    `
      /* Sized through custom properties — see the note in brand-icon.ts. */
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
export class UiIcon {
  readonly name = input.required<UiIconName>();
}
