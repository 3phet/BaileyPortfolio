import { LookChoices } from '../look/look-options';

export interface Credit {
  readonly role: string;
  readonly name: string;
}

export interface Film {
  /** The film's web address: 'one' becomes /films/one. */
  readonly slug: string;
  readonly title: string;
  readonly year: string;
  readonly kind: string;
  readonly length: string;
  /** The film's normal YouTube link. */
  readonly youtube: string;
  /** An image from the film. Leave it '' to use YouTube's own thumbnail. */
  readonly still: string;
  readonly about: string;
  readonly credits: readonly Credit[];
}

export interface Photo {
  readonly src: string;
  /** Size in pixels, so the page never jumps while photos load. */
  readonly width: number;
  readonly height: number;
  readonly caption: string;
}

export interface ContactLine {
  readonly label: string;
  readonly text: string;
  /** Optional: 'https://…' or 'mailto:…' makes the text a link. */
  readonly href?: string;
}

export interface SiteContent {
  readonly name: string;
  readonly notice: string;
  readonly films: readonly Film[];
  readonly photos: readonly Photo[];
  readonly about: {
    readonly portrait: string;
    readonly portraitAlt: string;
    readonly heading: string;
    readonly paragraphs: readonly string[];
    readonly contact: readonly ContactLine[];
  };
  readonly look: LookChoices;
  readonly showLookPanel: boolean;
}
