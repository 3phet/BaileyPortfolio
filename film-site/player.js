// FAST YOUTUBE PLAYER
// Nothing from YouTube loads with the page. warm() fetches YouTube's player code when a
// visitor points at a film, so it is usually ready by the time they click. One player is
// kept and reused, so a second film starts without loading the player again.
const Player = (() => {
  const $ = id => document.getElementById(id);
  const stage = $('stage'), screen = $('screen'), bar = $('bar'), status = $('status');
  const seek = $('seek'), vol = $('vol'), play = $('b-play'), mute = $('b-mute'), full = $('b-full');
  // iPhones can only make YouTube's own controls full screen, so they keep those.
  const ownControls = !!document.fullscreenEnabled;
  let api, yt, ready = false, wanted = null, film = null, dragging = false, timer;

  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const I = {
    play: icon('M7 4v16l13-8z'), pause: icon('M6 4h4v16H6zM14 4h4v16h-4z'),
    sound: icon('M3 9v6h4l6 5V4L7 9zM16 8a5 5 0 0 1 0 8M18.500 5a9 9 0 0 1 0 14'),
    muted: icon('M3 9v6h4l6 5V4L7 9zM16 9l6 6M22 9l-6 6'),
    full: icon('M3 9V3h6v2H5v4zM15 3h6v6h-2V5h-4zM21 15v6h-6v-2h4v-4zM9 21H3v-6h2v4h4z'),
  };
  play.innerHTML = I.play; mute.innerHTML = I.sound; full.innerHTML = I.full;

  const idOf = url => (String(url).match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/) || String(url).match(/^([\w-]{11})$/) || [])[1] || '';
  const clock = s => { s = Math.floor(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };

  function say(text, link) {
    status.textContent = text || '';
    if (link) { const a = document.createElement('a'); a.href = link; a.textContent = 'Watch on YouTube'; status.append(' ', a); }
  }
  const watchUrl = () => film && idOf(film.youtube) ? 'https://www.youtube.com/watch?v=' + idOf(film.youtube) : '';

  function warm() {
    return api ||= new Promise((done, fail) => {
      if (window.YT?.Player) return done();
      window.onYouTubeIframeAPIReady = done;
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = () => fail(new Error('blocked'));
      document.head.append(s);
      setTimeout(() => fail(new Error('slow')), 12000);
    }).catch(e => { api = null; throw e; });
  }

  function tick() {
    if (!ready || dragging) return;
    const now = yt.getCurrentTime() || 0, all = yt.getDuration() || 0;
    $('t-now').textContent = clock(now); $('t-all').textContent = clock(all);
    seek.value = all ? now / all * 1000 : 0; paint(seek);
  }
  const paint = r => r.style.setProperty('--fill', (r.value - r.min) / (r.max - r.min) * 100 + '%');

  function changed(state) {
    const on = state === 1 || state === 3;
    play.innerHTML = on ? I.pause : I.play; play.setAttribute('aria-label', on ? 'Pause' : 'Play');
    clearInterval(timer); if (on) timer = setInterval(tick, 250);
    if (state === 1) { say(''); if (!wanted) yt.pauseVideo(); }
    tick();
  }
  function failed(code) {
    const why = { 2: 'This film’s YouTube link looks wrong.', 100: 'YouTube says this film is private or was removed.', 101: 'Embedding is turned off for this film on YouTube.', 150: 'Embedding is turned off for this film on YouTube.', 153: 'YouTube needs the site to be opened from a web address, not from a file.' };
    say(why[code] || 'YouTube could not play this film.', code === 2 ? '' : watchUrl());
  }

  async function open(f) {
    film = f; const id = idOf(f.youtube);
    if (!id) { stop(); return say('This film plays here once its YouTube link is added.'); }
    wanted = id; say('Loading film');
    try { await warm(); } catch { if (wanted === id) say('This page can’t reach YouTube right now.', watchUrl()); return; }
    if (wanted !== id) return;                       // visitor already moved on
    stage.classList.add('live'); bar.hidden = !ownControls;
    if (yt) { if (ready) yt.loadVideoById(id); return; }
    const spot = document.createElement('div'); screen.append(spot);
    yt = new YT.Player(spot, {
      width: '100%', height: '100%', videoId: id, host: 'https://www.youtube-nocookie.com',
      playerVars: { autoplay: 1, controls: ownControls ? 0 : 1, playsinline: 1, rel: 0, origin: location.origin },
      events: {
        onReady() { ready = true; if (!wanted) return; if (wanted !== id) yt.loadVideoById(wanted); else yt.playVideo(); },
        onStateChange: e => changed(e.data),
        onError: e => failed(e.data),
        onAutoplayBlocked: () => say('Your browser is waiting for you to press play.'),
      },
    });
  }
  function stop() { wanted = null; stage.classList.remove('live'); bar.hidden = true; if (ready) yt.pauseVideo(); say(''); }

  const toggle = () => ready && (yt.getPlayerState() === 1 ? yt.pauseVideo() : yt.playVideo());
  const jump = s => { if (ready) { yt.seekTo(Math.max(0, yt.getCurrentTime() + s), true); tick(); } };
  const setMute = on => { if (!ready) return; on ? yt.mute() : yt.unMute(); mute.innerHTML = on ? I.muted : I.sound; mute.setAttribute('aria-label', on ? 'Unmute' : 'Mute'); };
  const goFull = () => document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen?.().catch(() => say('Full screen is not available here.'));

  play.onclick = toggle; full.onclick = goFull; mute.onclick = () => ready && setMute(!yt.isMuted());
  seek.oninput = () => { dragging = true; paint(seek); if (ready) $('t-now').textContent = clock(seek.value / 1000 * yt.getDuration()); };
  seek.onchange = () => { dragging = false; if (ready) yt.seekTo(seek.value / 1000 * yt.getDuration(), true); };
  vol.oninput = () => { paint(vol); if (ready) { yt.setVolume(+vol.value); setMute(+vol.value === 0); } };
  paint(seek); paint(vol);
  addEventListener('keydown', e => {
    if (!wanted || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,a,dialog,#direct') || (e.key === ' ' && e.target.closest('button'))) return;
    const act = { ' ': toggle, k: toggle, ArrowLeft: () => jump(-5), ArrowRight: () => jump(5), m: () => ready && setMute(!yt.isMuted()), f: goFull }[e.key];
    if (act) { e.preventDefault(); act(); }
  });
  return { open, stop, idOf, warm: f => { if (idOf(f.youtube)) warm().catch(() => {}); } };
})();
