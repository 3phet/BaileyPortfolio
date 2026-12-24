import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTENT } from '../content/content';
import { YoutubeApi } from '../player/youtube-api';
import { YoutubePlayer } from '../player/youtube-player';
import { filmStill } from '../player/youtube-url';

@Component({
  selector: 'app-film-page',
  imports: [RouterLink, YoutubePlayer],
  templateUrl: './film-page.html',
  styleUrl: './film-page.css',
})
export class FilmPage {
  /** Filled in by the router from the address: /films/one gives 'one'. */
  readonly slug = input.required<string>();

  private readonly api = inject(YoutubeApi);
  protected readonly still = filmStill;
  private readonly index = computed(() => CONTENT.films.findIndex((f) => f.slug === this.slug()));
  protected readonly film = computed(() => CONTENT.films.at(this.index()));
  protected readonly found = computed(() => this.index() >= 0);
  protected readonly next = computed(
    () => CONTENT.films[(this.index() + 1) % CONTENT.films.length],
  );

  protected warmNext(): void {
    this.api.warm(this.next().youtube);
  }
}
