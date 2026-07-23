import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { SectionTitle } from '../../../shared/section-title/section-title';
import { TechStack } from '../tech-stack/tech-stack';
import { CodeMachine } from '../../../shared/code-machine/code-machine';
import { RevealOnScrollDirective } from '../../../directives/reveal-on-scroll.directive';
import { ScrollFadeDirective } from '../../../directives/scroll-fade.directive';
import { LocaleService } from '../../../shared/locale.service';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionTitle, TechStack, CodeMachine, RevealOnScrollDirective, ScrollFadeDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  private readonly locales = inject(LocaleService);

  protected readonly copy = computed(() => this.locales.copy().about);
}
