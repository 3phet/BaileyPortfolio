import { Component, ElementRef, computed, input, signal, viewChild } from '@angular/core';
import { Photo } from '../content/content.model';

/** Shows one photo at full size, with previous and next. */
@Component({
  selector: 'app-lightbox',
  templateUrl: './lightbox.html',
  styleUrl: './lightbox.css',
})
export class Lightbox {
  readonly photos = input.required<readonly Photo[]>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly index = signal(0);
  protected readonly photo = computed(() => this.photos()[this.index()]);

  open(index: number): void {
    this.index.set(index);
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected step(by: number): void {
    const count = this.photos().length;
    this.index.update((i) => (i + by + count) % count);
  }
}
