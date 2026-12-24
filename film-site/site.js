// PAGES: films, one film, photography, about. All words and pictures come from content.js.
{
  const $ = id => document.getElementById(id), C = CONTENT;
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const still = f => f.still || `https://i.ytimg.com/vi/${Player.idOf(f.youtube)}/maxresdefault.jpg`;
  // YouTube sends a tiny grey picture when a film has no large thumbnail; swap in the smaller real one.
  document.addEventListener('load', e => { const i = e.target; if (i.src?.includes('/maxresdefault') && i.naturalWidth < 200) i.src = i.src.replace('maxres', 'hq'); }, true);

  $('mark').textContent = C.name;
  const facts = f => esc([f.kind, f.year, f.length].filter(Boolean).join(', '));

  $('backdrop').innerHTML = C.films.map((f, i) => `<img src="${esc(still(f))}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`).join('');
  $('filmlist').innerHTML = C.films.map((f, i) => `<li><a href="#film-${esc(f.slug)}" data-i="${i}">
    <img src="${esc(still(f))}" alt="" loading="lazy" width="1600" height="900"><strong>${esc(f.title)}</strong><span>${facts(f)}</span></a></li>`).join('');

  const shots = [...$('backdrop').children], rows = [...$('filmlist').querySelectorAll('a')];
  function feature(i) { shots.forEach((x, n) => { if (n === i) x.loading = 'eager'; x.classList.toggle('on', n === i); }); rows.forEach((x, n) => x.classList.toggle('on', n === i)); }
  feature(0);
  for (const type of ['pointerover', 'focusin', 'touchstart']) $('filmlist').addEventListener(type, e => {
    const a = e.target.closest('a'); if (a) { feature(+a.dataset.i); Player.warm(C.films[a.dataset.i]); }
  }, { passive: true });

  function showFilm(f) {
    const next = C.films[(C.films.indexOf(f) + 1) % C.films.length];
    $('screen').style.backgroundImage = `url("${still(f)}")`;
    $('filminfo').innerHTML = `<div><h1>${esc(f.title)}</h1><p class="facts">${facts(f)}</p></div>
      <div><p>${esc(f.about)}</p><dl>${f.credits.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
      <a class="next" href="#film-${esc(next.slug)}"><img src="${esc(still(next))}" alt="" width="1600" height="900"><span>Next film</span><strong>${esc(next.title)}</strong></a>`;
    $('filminfo').querySelector('.next').onpointerenter = () => Player.warm(next);
    Player.open(f);
  }

  $('wall').innerHTML = C.photos.map((p, i) => `<button data-i="${i}" style="--r:${p.w / p.h}"><img src="${esc(p.src)}" width="${p.w}" height="${p.h}" alt="${esc(p.caption)}" loading="lazy"></button>`).join('');
  const box = $('lightbox'); let at = 0;
  const showPhoto = i => { at = (i + C.photos.length) % C.photos.length; const p = C.photos[at]; box.querySelector('img').src = p.src; box.querySelector('img').alt = p.caption; box.querySelector('span').textContent = p.caption; };
  $('wall').onclick = e => { const b = e.target.closest('button'); if (b) { showPhoto(+b.dataset.i); box.showModal(); } };
  box.onclick = e => { const b = e.target.closest('button'); if (b?.dataset.go) showPhoto(at + +b.dataset.go); else if (b || e.target === box) box.close(); };
  box.onkeydown = e => { if (e.key === 'ArrowRight') showPhoto(at + 1); if (e.key === 'ArrowLeft') showPhoto(at - 1); };

  const A = C.about, link = v => /^https?:/.test(v) ? `<a href="${esc(v)}">${esc(v.replace(/^https?:\/\/(www\.)?/, ''))}</a>` : /^\S+@\S+$/.test(v) ? `<a href="mailto:${esc(v)}">${esc(v)}</a>` : esc(v);
  $('portrait').src = A.portrait; $('portrait').alt = A.portraitAlt;
  $('aboutcopy').innerHTML = `<h1>${esc(A.heading)}</h1>${A.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}<dl>${A.contact.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${link(v)}</dd></div>`).join('')}</dl>`;
  $('foot').textContent = [C.name, C.notice].filter(Boolean).join('. ');

  let first = true;
  function route() {
    const h = location.hash.slice(1); if (h === 'main') return;
    const film = C.films.find(f => 'film-' + f.slug === h);
    const view = film ? 'film' : ['films', 'photography', 'about'].includes(h) ? h : 'films';
    document.querySelectorAll('.view').forEach(v => v.hidden = v.id !== 'view-' + view);
    document.body.dataset.view = view;
    document.querySelectorAll('nav a').forEach(a => { const on = a.hash === '#' + (film ? 'films' : view); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    if (film) showFilm(film); else Player.stop();
    if (!first) { scrollTo(0, 0); $('main').focus({ preventScroll: true }); }
    first = false;
  }
  addEventListener('hashchange', route); route();
}
