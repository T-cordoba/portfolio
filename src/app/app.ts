import { afterNextRender, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CausticsBackground } from './components/layout/caustics-background/caustics-background';
import { Navbar } from './components/layout/navbar/navbar';
import { Hero } from './components/layout/hero/hero';
import { About } from './components/layout/about/about';
import { Projects } from './components/layout/projects/projects';
import { Contact } from './components/layout/contact/contact';
import { Footer } from './components/layout/footer/footer';
import { ToastHost } from './shared/toast/toast-host';
import { LocaleService } from './shared/locale.service';
import { ViewportStateService } from './shared/viewport-state.service';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CausticsBackground, Navbar, Hero, About, Projects, Contact, Footer, ToastHost],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly viewportState = inject(ViewportStateService);

  protected readonly copy = inject(LocaleService).copy;

  /**
   * The edge fades are removed *before* the page physically bottoms out, so a
   * vignette never lingers over content that is already fully framed:
   *  - the top fade leaves on the same boundary that expands the navbar
   *    (the hero dropping below half the viewport);
   *  - the bottom fade leaves as soon as the footer comes into view.
   */
  protected readonly hideTopFade = this.viewportState.heroMostlyVisible;
  protected readonly hideBottomFade = this.viewportState.footerVisible;

  constructor() {
    afterNextRender(() => this.viewportState.init());
  }
}
