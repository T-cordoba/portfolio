export type ProjectId = 'ledger' | 'atlas' | 'signal';

/** Identity, links and assets. The prose lives in the copy, keyed by `id`. */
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
