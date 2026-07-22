/** An external social / contact destination. */
export interface SocialLink {
  readonly label: string;
  readonly url: string;
  /** Brand icon key registered in the brand icon registry. */
  readonly icon: string;
}
