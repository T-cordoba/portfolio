import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ProjectView } from '../../models/project.model';
import { LocaleService } from '../../shared/locale.service';
import { BrowserPreview } from '../../shared/browser-preview/browser-preview';
import { Button } from '../../shared/button/button';
import { BrandIcon } from '../../shared/icons/brand-icon';
import { UiIcon } from '../../shared/icons/ui-icon';

@Component({
  selector: 'app-project-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrowserPreview, Button, BrandIcon, UiIcon],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  readonly project = input.required<ProjectView>();
  readonly reversed = input(false);
  readonly index = input.required<string>();

  private readonly locales = inject(LocaleService);

  protected readonly copy = computed(() => this.locales.copy().projects);
}
