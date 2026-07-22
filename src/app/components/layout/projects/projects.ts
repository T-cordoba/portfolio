import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJECTS } from '../../../data/projects.data';
import { ProjectCard } from '../../project-card/project-card';
import { SectionTitle } from '../../../shared/section-title/section-title';
import { RevealOnScrollDirective } from '../../../directives/reveal-on-scroll.directive';
import { ScrollFadeDirective } from '../../../directives/scroll-fade.directive';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProjectCard, SectionTitle, RevealOnScrollDirective, ScrollFadeDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = PROJECTS;

  protected ordinal(index: number): string {
    return String(index + 1).padStart(2, '0');
  }
}
