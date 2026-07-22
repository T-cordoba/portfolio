import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { PROJECTS } from '../../../data/projects.data';
import { ProjectCard } from '../../project-card/project-card';
import { SectionTitle } from '../../../shared/section-title/section-title';
import { RevealOnScrollDirective } from '../../../directives/reveal-on-scroll.directive';
import { ScrollFadeDirective } from '../../../directives/scroll-fade.directive';
import { LocaleService } from '../../../shared/locale.service';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProjectCard, SectionTitle, RevealOnScrollDirective, ScrollFadeDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  private readonly locales = inject(LocaleService);

  protected readonly copy = computed(() => this.locales.copy().projects);

  // The invariant record joined with the active locale's title/description.
  protected readonly projects = computed(() => {
    const items = this.copy().items;
    return PROJECTS.map((project) => ({ ...project, ...items[project.id] }));
  });

  protected ordinal(index: number): string {
    return String(index + 1).padStart(2, '0');
  }
}
