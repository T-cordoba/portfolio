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

/** Contact section; the email is copied to the clipboard rather than mailto'd. */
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

    // The legacy path must stay inside the click's user-gesture context.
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
