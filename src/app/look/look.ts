import { DOCUMENT, Service, effect, inject, signal } from '@angular/core';
import { CONTENT } from '../content/content';
import { LETTERING_FONTS, LOOK_OPTIONS, LookChoices, LookGroup } from './look-options';

const STORAGE_KEY = 'look';
const GROUPS = Object.keys(LOOK_OPTIONS) as LookGroup[];

/** Holds the current look and applies it to the page. */
@Service()
export class Look {
  private readonly document = inject(DOCUMENT);
  private readonly loadedFonts = new Set<string>();
  private readonly current = signal<LookChoices>(this.restore());
  readonly choices = this.current.asReadonly();

  constructor() {
    // Runs whenever a choice changes.
    effect(() => {
      const { colour, lettering } = this.current();
      this.document.documentElement.dataset['colour'] = colour;
      this.document.documentElement.dataset['lettering'] = lettering;
      this.loadFont(LETTERING_FONTS[lettering]);
    });
  }

  choose(group: LookGroup, value: string): void {
    if (!(value in LOOK_OPTIONS[group].values)) return;
    this.current.update((look) => ({ ...look, [group]: value }));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.current()));
    } catch {
      // Private browsing can block storage. The look still changes, it just isn't remembered.
    }
  }

  private restore(): LookChoices {
    if (!CONTENT.showLookPanel) return CONTENT.look;
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
      const valid = GROUPS.filter((g) => saved[g] in LOOK_OPTIONS[g].values);
      return { ...CONTENT.look, ...Object.fromEntries(valid.map((g) => [g, saved[g]])) };
    } catch {
      return CONTENT.look;
    }
  }

  private loadFont(family: string): void {
    if (this.loadedFonts.has(family)) return;
    this.loadedFonts.add(family);
    const link = this.document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${family}&display=swap`;
    this.document.head.append(link);
  }
}
