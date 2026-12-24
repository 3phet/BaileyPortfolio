import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTENT } from '../content/content';
import { Film } from '../content/content.model';
import { Look } from '../look/look';
import { YoutubeApi } from '../player/youtube-api';
import { filmStill } from '../player/youtube-url';

@Component({
  selector: 'app-film-list',
  imports: [RouterLink],
  templateUrl: './film-list.html',
  styleUrl: './film-list.css',
  host: { '[attr.data-layout]': 'look.choices().films' },
})
export class FilmList {
  private readonly api = inject(YoutubeApi);
  protected readonly look = inject(Look);
  protected readonly films = CONTENT.films;
  protected readonly still = filmStill;
  /** The film whose still fills the window. */
  protected readonly featured = signal<Film | undefined>(CONTENT.films[0]);

  protected feature(film: Film): void {
    this.featured.set(film);
    this.api.warm(film.youtube);
  }
}
