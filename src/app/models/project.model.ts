export type ProjectId = 'ledger' | 'atlas' | 'signal';

/**
 * The locale-independent half of a project: identity, links and assets. The
 * title and description live in the copy dictionaries, keyed by `id`.
 */
export interface Project {
  readonly id: ProjectId;
  readonly tags: readonly string[];
  /** Shown in the browser-preview address bar; display only unless `liveDemo` is set. */
  readonly previewUrl: string;
  readonly previewImage: string;
  readonly repository: string;
  readonly liveDemo?: string;
}

/** The translated half, merged onto `Project` for rendering. */
export interface ProjectCopy {
  readonly title: string;
  readonly description: string;
}

export type ProjectView = Project & ProjectCopy;
