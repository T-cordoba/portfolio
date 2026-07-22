import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TECH_STACK_GROUPS } from '../../../data/tech-stack.data';
import { BrandIcon } from '../../../shared/icons/brand-icon';
import { RevealOnScrollDirective } from '../../../directives/reveal-on-scroll.directive';
import { LocaleService } from '../../../shared/locale.service';

@Component({
  selector: 'app-tech-stack',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrandIcon, RevealOnScrollDirective],
  templateUrl: './tech-stack.html',
  styleUrl: './tech-stack.scss',
})
export class TechStack {
  private readonly locales = inject(LocaleService);

  protected readonly groups = TECH_STACK_GROUPS;
  protected readonly groupTitles = computed(() => this.locales.copy().about.groups);
}
