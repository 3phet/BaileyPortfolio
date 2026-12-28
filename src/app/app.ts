import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CONTENT } from './content/content';
import { LookPanel } from './look/look-panel';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LookPanel],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly content = CONTENT;
}
