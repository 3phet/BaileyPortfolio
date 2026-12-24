import {
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { ClockPipe } from './clock-pipe';
import { YoutubeApi } from './youtube-api';
import { watchUrl, youtubeId } from './youtube-url';

const PLAYING = 1;
const BUFFERING = 3;

const ERRORS: Record<number, string> = {
  2: 'This film’s YouTube link looks wrong.',
  100: 'YouTube says this film is private or was removed.',
  101: 'Embedding is turned off for this film on YouTube.',
  150: 'Embedding is turned off for this film on YouTube.',
  153: 'YouTube needs the site to be opened from a web address, not from a file.',
};

/**
 * Plays one film with the site's own controls.
 * The controls sit below the picture because YouTube does not allow anything on top of it.
 */
@Component({
  selector: 'app-youtube-player',
  imports: [ClockPipe],
  templateUrl: './youtube-player.html',
  styleUrl: './youtube-player.css',
  host: { '(document:keydown)': 'useShortcut($event)' },
})
export class YoutubePlayer {
  /** The film's YouTube link. When it changes, the same player moves to the new film. */
  readonly url = input.required<string>();
  /** The picture shown until the film starts. */
  readonly poster = input('');

  private readonly api = inject(YoutubeApi);
  private readonly document = inject(DOCUMENT);
  private readonly stage = viewChild.required<ElementRef<HTMLElement>>('stage');
  private readonly screen = viewChild.required<ElementRef<HTMLElement>>('screen');

  private player?: YT.Player;
  private ready = false;
  private closed = false;
  private dragging = false;
  private ticker?: ReturnType<typeof setInterval>;
  private slowTimer?: ReturnType<typeof setTimeout>;

  // iPhones can only make YouTube's own controls full screen, so they keep those.
  protected readonly ownControls = !!this.document.fullscreenEnabled;
  protected readonly live = signal(false);
  protected readonly playing = signal(false);
  protected readonly time = signal(0);
  protected readonly duration = signal(0);
  protected readonly muted = signal(false);
  protected readonly volume = signal(100);
  protected readonly message = signal('');
  protected readonly offerLink = signal(false);
  protected readonly link = computed(() => watchUrl(this.url()));
  protected readonly progress = computed(() =>
    this.duration() ? (this.time() / this.duration()) * 100 : 0,
  );

  constructor() {
    // Runs after the page is drawn, and again whenever url changes.
    afterRenderEffect(() => {
      const id = youtubeId(this.url());
      untracked(() => void this.show(id));
    });
    inject(DestroyRef).onDestroy(() => {
      this.closed = true;
      this.stopTimers();
      this.player?.destroy();
    });
  }

  protected togglePlay(): void {
    if (!this.ready) return;
    if (this.playing()) this.player?.pauseVideo();
    else this.player?.playVideo();
  }

  protected previewSeek(event: Event): void {
    this.dragging = true;
    this.time.set(this.valueOf(event));
  }

  protected seek(event: Event): void {
    this.dragging = false;
    if (this.ready) this.player?.seekTo(this.valueOf(event), true);
  }

  protected toggleMute(): void {
    this.setMuted(!this.muted());
  }

  protected setVolume(event: Event): void {
    const volume = this.valueOf(event);
    this.volume.set(volume);
    if (this.ready) this.player?.setVolume(volume);
    this.setMuted(volume === 0);
  }

  protected toggleFullScreen(): void {
    if (this.document.fullscreenElement) void this.document.exitFullscreen();
    else
      this.stage()
        .nativeElement.requestFullscreen?.()
        .catch(() => this.say('Full screen is not available here.'));
  }

  protected useShortcut(event: Event): void {
    if (!(event instanceof KeyboardEvent)) return;
    const target = event.target instanceof Element ? event.target : null;
    if (!this.live() || event.ctrlKey || event.metaKey || event.altKey) return;
    if (target?.closest('input, a')) return;
    if (event.key === ' ' && target?.closest('button')) return; // the button handles its own space bar

    const shortcuts: Record<string, () => void> = {
      ' ': () => this.togglePlay(),
      k: () => this.togglePlay(),
      m: () => this.toggleMute(),
      f: () => this.toggleFullScreen(),
      ArrowLeft: () => this.jump(-5),
      ArrowRight: () => this.jump(5),
    };
    const action = shortcuts[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  }

  private async show(id: string): Promise<void> {
    this.stopTimers();
    this.time.set(0);
    this.duration.set(0);
    if (!id) {
      this.live.set(false);
      if (this.ready) this.player?.pauseVideo();
      this.say('This film plays here once its YouTube link is added.');
      return;
    }
    this.say('Loading film');
    try {
      await this.api.load();
    } catch {
      if (!this.closed) this.say('This page can’t reach YouTube right now.', true);
      return;
    }
    // The visitor may have left, or picked another film, while YouTube was loading.
    if (this.closed || id !== youtubeId(this.url())) return;

    this.live.set(true);
    this.slowTimer = setTimeout(
      () => this.say('This film is taking a while to start.', true),
      10_000,
    );
    if (!this.player) this.createPlayer(id);
    else if (this.ready) this.player.loadVideoById(id);
  }

  private createPlayer(id: string): void {
    const spot = this.document.createElement('div');
    this.screen().nativeElement.append(spot);
    this.player = new YT.Player(spot, {
      width: '100%',
      height: '100%',
      videoId: id,
      playerVars: {
        autoplay: 1,
        controls: this.ownControls ? 0 : 1,
        playsinline: 1,
        rel: 0,
        origin: this.document.location.origin,
      },
      events: {
        onReady: () => this.start(id),
        onStateChange: (event) => this.updateState(event.data),
        onError: (event) => this.fail(event.data),
        onAutoplayBlocked: () => {
          clearTimeout(this.slowTimer);
          this.say('Your browser is waiting for you to press play.');
        },
      },
    });
  }

  private start(firstId: string): void {
    this.ready = true;
    const wanted = youtubeId(this.url());
    if (!wanted) return;
    if (wanted === firstId) this.player?.playVideo();
    else this.player?.loadVideoById(wanted);
  }

  private updateState(state: number): void {
    if (!this.live()) {
      if (state === PLAYING) this.player?.pauseVideo();
      return;
    }
    if (state === PLAYING) {
      clearTimeout(this.slowTimer);
      this.say('');
    }
    this.playing.set(state === PLAYING || state === BUFFERING);
    clearInterval(this.ticker);
    if (this.playing()) this.ticker = setInterval(() => this.readTime(), 250);
    this.readTime();
  }

  private readTime(): void {
    if (!this.ready || !this.player) return;
    this.duration.set(this.player.getDuration() || 0);
    if (!this.dragging) this.time.set(this.player.getCurrentTime() || 0);
  }

  private jump(seconds: number): void {
    if (!this.ready || !this.player) return;
    const time = Math.max(0, this.player.getCurrentTime() + seconds);
    this.player.seekTo(time, true);
    this.time.set(time);
  }

  private setMuted(muted: boolean): void {
    if (!this.ready) return;
    if (muted) this.player?.mute();
    else this.player?.unMute();
    this.muted.set(muted);
  }

  private fail(code: number): void {
    clearTimeout(this.slowTimer);
    this.say(ERRORS[code] ?? 'YouTube could not play this film.', code !== 2);
  }

  private say(message: string, offerLink = false): void {
    this.message.set(message);
    this.offerLink.set(offerLink);
  }

  private stopTimers(): void {
    clearInterval(this.ticker);
    clearTimeout(this.slowTimer);
    this.playing.set(false);
  }

  private valueOf(event: Event): number {
    return Number((event.target as HTMLInputElement).value);
  }
}
