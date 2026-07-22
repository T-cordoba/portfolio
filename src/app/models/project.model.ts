export type ProjectId = 'lymon' | 'beverage-ledger' | 'notarias-sabado';

/** Identity, links and assets. The prose lives in the copy, keyed by `id`. */
export interface Project {
  readonly id: ProjectId;
  readonly tags: readonly string[];
  readonly previewImage: string;
  /** Shown in the browser-preview address bar. Omitted when there is no public site. */
  readonly previewUrl?: string;
  /** Omitted when the source is private, so the card never renders a dead link. */
  readonly repository?: string;
  readonly liveDemo?: string;
  /** Marks work whose source cannot be shared, so the card can say so. */
  readonly privateSource?: boolean;
}

/** The translated half, merged onto `Project` for rendering. */
export interface ProjectCopy {
  readonly title: string;
  readonly description: string;
}

export type ProjectView = Project & ProjectCopy;
