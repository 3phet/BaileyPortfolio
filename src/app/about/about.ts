import { Component } from '@angular/core';
import { CONTENT } from '../content/content';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly about = CONTENT.about;
}
