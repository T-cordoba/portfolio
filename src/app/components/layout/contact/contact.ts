import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { PERSONAL, SOCIAL_LINKS } from '../../../data/site-content';
import { SectionTitle } from '../../../shared/section-title/section-title';
import { Button } from '../../../shared/button/button';
import { BrandIcon } from '../../../shared/icons/brand-icon';
import { UiIcon } from '../../../shared/icons/ui-icon';
import { RevealOnScrollDirective } from '../../../directives/reveal-on-scroll.directive';
import { ScrollFadeDirective } from '../../../directives/scroll-fade.directive';
import { LocaleService } from '../../../shared/locale.service';
import { ToastService } from '../../../shared/toast/toast.service';

/**
 * Contact section. The email is copied to the clipboard through a physical
 * button (rather than a mailto link); the confirmation is a toast, which is
 * announced to assistive technology by the toast host's live region.
 */
@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SectionTitle,
    Button,
    BrandIcon,
    UiIcon,
    RevealOnScrollDirective,
    ScrollFadeDirective,
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly personal = PERSONAL;
  protected readonly linkedin = SOCIAL_LINKS.linkedin;

  private readonly toasts = inject(ToastService);
  private readonly locales = inject(LocaleService);

  protected readonly copy = computed(() => this.locales.copy().contact);

  protected copyEmail(): void {
    const email = this.personal.email;

    // Prefer the async Clipboard API; fall back to the legacy path when it is
    // unavailable or rejects. The legacy path must run inside the click's
    // user-gesture context, so it is invoked synchronously when the modern API
    // is not present.
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(
        () => this.onCopySuccess(),
        () => {
          if (legacyCopy(email)) {
            this.onCopySuccess();
          } else {
            this.toasts.show(this.copy().copyFailure);
          }
        },
      );
    } else if (legacyCopy(email)) {
      this.onCopySuccess();
    } else {
      this.toasts.show(this.copy().copyFailure);
    }
  }

  private onCopySuccess(): void {
    this.toasts.show(this.copy().copySuccess, 'success');
  }
}

/** Legacy clipboard copy via a hidden textarea and `execCommand`. */
function legacyCopy(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
