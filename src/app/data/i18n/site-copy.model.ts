import { ProjectCopy, ProjectId } from '../../models/project.model';
import { SectionId } from '../../models/section.model';
import { TechGroupId } from '../../models/tech-stack.model';

/**
 * Every translatable string on the site.
 *
 * Each locale file declares `satisfies SiteCopy`, so a key added here — or a
 * section, project or tech group added to the unions above — fails to compile
 * until *every* language supplies it. Missing translations cannot ship silently.
 *
 * Strings that interpolate a value are functions rather than templates with
 * placeholders: word order and prepositions differ between languages, and a
 * function lets each locale phrase the whole sentence on its own terms.
 */
export interface SiteCopy {
  /** Endonym shown on the language switch (always in its own language). */
  readonly localeName: string;
  /** Professional role, used in the hero, the brandmark and the footer. */
  readonly role: string;

  readonly meta: {
    readonly title: string;
    readonly description: string;
  };

  readonly skipLink: string;

  readonly nav: {
    readonly landmark: string;
    readonly items: Readonly<Record<SectionId, string>>;
    readonly backToTop: string;
    readonly toggleMenu: string;
    readonly language: string;
    readonly switchTo: (language: string) => string;
  };

  readonly hero: {
    /** Cycled by the typing animation; the first is shown under reduced motion. */
    readonly taglines: readonly string[];
    readonly resumeLabel: string;
    readonly resumePending: string;
    readonly scrollHint: string;
    readonly scrollHintAria: string;
    readonly profileAria: (network: string) => string;
  };

  readonly about: {
    readonly kicker: string;
    readonly title: string;
    readonly paragraphs: readonly string[];
    readonly groups: Readonly<Record<TechGroupId, string>>;
  };

  readonly projects: {
    readonly kicker: string;
    readonly title: string;
    readonly subtitle: string;
    readonly repositoryLabel: string;
    readonly liveDemoLabel: string;
    readonly previewAlt: (project: string) => string;
    readonly openInNewTab: (url: string) => string;
    readonly actionAria: (action: string, project: string) => string;
    readonly items: Readonly<Record<ProjectId, ProjectCopy>>;
  };

  readonly contact: {
    readonly kicker: string;
    readonly title: string;
    readonly subtitle: string;
    readonly emailLabel: string;
    readonly openProfile: string;
    readonly openProfileAria: string;
    readonly copyEmail: string;
    readonly copyEmailAria: string;
    readonly copySuccess: string;
    readonly copyFailure: string;
  };

  readonly toast: {
    readonly dismiss: string;
  };
}
