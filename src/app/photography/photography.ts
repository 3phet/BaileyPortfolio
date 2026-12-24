import { Component, inject } from '@angular/core';
import { CONTENT } from '../content/content';
import { Look } from '../look/look';
import { Lightbox } from './lightbox';

@Component({
  selector: 'app-photography',
  imports: [Lightbox],
  templateUrl: './photography.html',
  styleUrl: './photography.css',
  host: { '[attr.data-layout]': 'look.choices().photos' },
})
export class Photography {
  protected readonly look = inject(Look);
  protected readonly photos = CONTENT.photos;
}
