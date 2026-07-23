export type TechGroupId = 'languages' | 'frameworks' | 'tools';

export interface Technology {
  /** Brand icon key registered in the brand icon registry. */
  readonly icon: string;
  readonly name: string;
}

export interface TechnologyGroup {
  readonly id: TechGroupId;
  readonly technologies: readonly Technology[];
}
