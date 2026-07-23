export type ProjectId = 'lymon' | 'beverage-ledger' | 'notarias-sabado';

export interface Project {
  readonly id: ProjectId;
  readonly tags: readonly string[];
  readonly previewImage: string;
  readonly previewUrl?: string;
  readonly repository?: string;
  readonly liveDemo?: string;
  readonly privateSource?: boolean;
}

export interface ProjectCopy {
  readonly title: string;
  readonly description: string;
}

export type ProjectView = Project & ProjectCopy;
