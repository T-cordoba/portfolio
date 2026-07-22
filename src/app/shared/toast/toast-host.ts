import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from './toast.service';
import { UiIcon } from '../icons/ui-icon';
import { LocaleService } from '../locale.service';

/**
 * Renders the live toast queue in the bottom-right corner. Mounted once, at the
 * app shell level. Each card is a small polymer chip: tap anywhere to dismiss,
 * an explicit close button for keyboard users, and a progress bar counting the
 * remaining lifetime down.
 */
@Component({
  selector: 'app-toast-host',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiIcon],
  templateUrl: './toast-host.html',
  styleUrl: './toast-host.scss',
})
export class ToastHost {
  private readonly toastService = inject(ToastService);

  protected readonly toasts = this.toastService.toasts;
  protected readonly copy = inject(LocaleService).copy;

  protected dismiss(id: number): void {
    this.toastService.dismiss(id);
  }
}
