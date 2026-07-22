import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ABOUT_PARAGRAPHS } from '../../../data/site-content';
import { SectionTitle } from '../../../shared/section-title/section-title';
import { TechStack } from '../tech-stack/tech-stack';
import { RevealOnScrollDirective } from '../../../directives/reveal-on-scroll.directive';
import { ScrollFadeDirective } from '../../../directives/scroll-fade.directive';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionTitle, TechStack, RevealOnScrollDirective, ScrollFadeDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly paragraphs = ABOUT_PARAGRAPHS;
}
