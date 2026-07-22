/** An external link rendered as a physical button on a project card. */
export interface ProjectLink {
  readonly label: string;
  readonly url: string;
}

/** A showcased project rendered as a full-width alternating card. */
export interface Project {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
  /** Shown in the browser-preview address bar; display only unless `liveDemo` is set. */
  readonly previewUrl: string;
  readonly previewImage: string;
  readonly repository: ProjectLink;
  readonly liveDemo?: ProjectLink;
}
