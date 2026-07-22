export type TechGroupId = 'languages' | 'frameworks' | 'tools';

/** One technology, rendered as a labelled polymer icon tile. */
export interface Technology {
  /** Brand icon key registered in the brand icon registry. */
  readonly icon: string;
  /** Product name - a proper noun, so it is the same in every locale. */
  readonly name: string;
}

/** A group of related technologies; its title comes from the copy, keyed by `id`. */
export interface TechnologyGroup {
  readonly id: TechGroupId;
  readonly technologies: readonly Technology[];
}
