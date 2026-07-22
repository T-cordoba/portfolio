import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from './toast.service';
import { UiIcon } from '../icons/ui-icon';
import { LocaleService } from '../locale.service';

/** The live toast queue, bottom-right. Mounted once, at the app shell level. */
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
