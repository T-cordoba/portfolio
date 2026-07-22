/** A single entry in the primary navigation, linking to an in-page section. */
export interface NavigationItem {
  readonly label: string;
  /** Target section id (without the leading `#`). */
  readonly sectionId: string;
}
