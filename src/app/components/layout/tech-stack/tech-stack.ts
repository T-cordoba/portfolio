import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TECH_STACK_GROUPS } from '../../../data/tech-stack.data';
import { BrandIcon } from '../../../shared/icons/brand-icon';
import { RevealOnScrollDirective } from '../../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-tech-stack',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrandIcon, RevealOnScrollDirective],
  templateUrl: './tech-stack.html',
  styleUrl: './tech-stack.scss',
})
export class TechStack {
  protected readonly groups = TECH_STACK_GROUPS;
}
