import { KeyValuePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Look } from './look';
import { LOOK_OPTIONS, LookGroup } from './look-options';

/** A panel for trying looks. Turn it off with showLookPanel in content.ts. */
@Component({
  selector: 'app-look-panel',
  imports: [KeyValuePipe],
  templateUrl: './look-panel.html',
  styleUrl: './look-panel.css',
})
export class LookPanel {
  private readonly router = inject(Router);
  protected readonly look = inject(Look);
  protected readonly groups = Object.keys(LOOK_OPTIONS) as LookGroup[];
  protected readonly options = LOOK_OPTIONS;
  protected readonly copied = signal('');
  /** Keeps the options in the order they are written. */
  protected readonly asWritten = () => 0;

  protected choose(group: LookGroup, value: string): void {
    this.look.choose(group, value);
    this.copied.set('');
    if (group === 'films') void this.router.navigate(['/films']);
    if (group === 'photos') void this.router.navigate(['/photography']);
  }

  protected async copy(): Promise<void> {
    const line = `look: ${JSON.stringify(this.look.choices())}`;
    try {
      await navigator.clipboard.writeText(line);
      this.copied.set('Copied. Paste it over the look line in content.ts, or into the chat.');
    } catch {
      this.copied.set(line);
    }
  }
}
