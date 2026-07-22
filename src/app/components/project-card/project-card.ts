import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Project } from '../../models/project.model';
import { BrowserPreview } from '../../shared/browser-preview/browser-preview';
import { Button } from '../../shared/button/button';
import { BrandIcon } from '../../shared/icons/brand-icon';
import { UiIcon } from '../../shared/icons/ui-icon';

/**
 * A full-width project showcase: a browser mockup on one side and the project
 * details on the other. The layout mirrors on alternate cards via `reversed`.
 */
@Component({
  selector: 'app-project-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrowserPreview, Button, BrandIcon, UiIcon],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  readonly project = input.required<Project>();
  /** When true, the media column moves to the right (mirrored layout). */
  readonly reversed = input(false);
  /** Two-digit ordinal shown as a label (e.g. "01"). */
  readonly index = input.required<string>();
}
