/** One technology, rendered as a labelled polymer icon tile. */
export interface Technology {
  /** Brand icon key registered in the brand icon registry. */
  readonly icon: string;
  readonly name: string;
}

/** A titled group of related technologies (e.g. "Languages"). */
export interface TechnologyGroup {
  readonly title: string;
  readonly technologies: readonly Technology[];
}
