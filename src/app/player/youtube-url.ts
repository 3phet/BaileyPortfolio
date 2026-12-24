import { Film } from '../content/content.model';

/** Finds the 11-character video id in any common YouTube link. Returns '' if there is none. */
export function youtubeId(url: string): string {
  return (
    /(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/.exec(url)?.[1] ??
    /^[\w-]{11}$/.exec(url)?.[0] ??
    ''
  );
}

export function watchUrl(url: string): string {
  const id = youtubeId(url);
  return id && `https://www.youtube.com/watch?v=${id}`;
}

/** The film's own still, or YouTube's thumbnail when no still is given. */
export function filmStill(film: Film): string {
  return film.still || `https://i.ytimg.com/vi/${youtubeId(film.youtube)}/hqdefault.jpg`;
}
