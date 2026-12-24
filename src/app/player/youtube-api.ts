import { DOCUMENT, Service, inject } from '@angular/core';
import { youtubeId } from './youtube-url';

/**
 * Loads YouTube's player code, once, and only when it is needed.
 * Pages call warm() when a visitor points at a film, so it is usually ready by the click.
 */
@Service()
export class YoutubeApi {
  private readonly document = inject(DOCUMENT);
  private loading?: Promise<void>;

  warm(filmUrl: string): void {
    if (youtubeId(filmUrl)) this.load().catch(() => undefined);
  }

  load(): Promise<void> {
    this.loading ??= this.addScript().catch((error: unknown) => {
      this.loading = undefined; // allow another try
      throw error;
    });
    return this.loading;
  }

  private addScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      const page = this.document.defaultView as Window & { onYouTubeIframeAPIReady?: () => void };
      page.onYouTubeIframeAPIReady = () => resolve();
      const script = this.document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.onerror = () => reject(new Error('YouTube could not be reached'));
      this.document.head.append(script);
      setTimeout(() => reject(new Error('YouTube took too long')), 12_000);
    });
  }
}
