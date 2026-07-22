import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PERSONAL, SOCIAL_LINKS } from '../../../data/site-content';
import { BrandIcon } from '../../../shared/icons/brand-icon';
import { LocaleService } from '../../../shared/locale.service';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrandIcon],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly personal = PERSONAL;
  protected readonly copy = inject(LocaleService).copy;
  protected readonly socials = [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin];
  protected readonly year = new Date().getFullYear();
}
