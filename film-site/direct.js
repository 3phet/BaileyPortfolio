// DIRECT THE LOOK: a panel for trying looks. It sets four words on the page; styles.css does the rest.
{
  const root = document.documentElement, KEY = 'look';
  const fonts = {
    credits: 'Sofia+Sans+Extra+Condensed:wght@700&family=Sofia+Sans:wght@400;600', titlecard: 'Bodoni+Moda:opsz,wght@6..96,500&family=Figtree:wght@400;600',
    festival: 'Familjen+Grotesk:wght@500;700', wide: 'Syne:wght@500;600;800',
  };
  const options = {
    colour: ['Colour', { velvet: 'Velvet red', blackout: 'Blackout', white: 'White screen', blueprint: 'Blueprint' }],
    lettering: ['Lettering', { credits: 'Poster credits', titlecard: 'Title card', festival: 'Festival', wide: 'Wide' }],
    films: ['Films page', { room: 'Full screen', grid: 'Grid', reel: 'Film strip' }],
    photos: ['Photography page', { wall: 'Wall', strip: 'One at a time' }],
  };
  let look = { ...CONTENT.look };
  if (CONTENT.showDirectPanel) try { const old = JSON.parse(localStorage.getItem(KEY)); for (const k in options) if (old?.[k] in options[k][1]) look[k] = old[k]; } catch {}
  const loaded = {};
  function apply() {
    for (const k in look) root.dataset[k] = look[k];
    const f = fonts[look.lettering];
    if (!loaded[f]) { loaded[f] = 1; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?family=${f}&display=swap`; document.head.append(l); }
  }
  apply();

  if (CONTENT.showDirectPanel) {
    const d = document.createElement('details'); d.id = 'direct';
    d.innerHTML = `<summary>Direct the look</summary><form>${Object.entries(options).map(([k, [name, o]]) =>
      `<fieldset><legend>${name}</legend>${Object.entries(o).map(([v, t]) => `<label><input type="radio" id="${k}-${v}" name="${k}" value="${v}" ${look[k] === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>`).join('')}
      <button type="button">Copy my choices</button><output></output></form>`;
    document.body.append(d);
    const words = () => 'Look: ' + Object.entries(options).map(([k, [n, o]]) => `${n.toLowerCase()} ${o[look[k]]}`).join(', ');
    d.onchange = e => {
      look[e.target.name] = e.target.value; apply(); d.querySelector('output').textContent = '';
      try { localStorage.setItem(KEY, JSON.stringify(look)); } catch {}
      const page = { films: '#films', photos: '#photography' }[e.target.name]; if (page) location.hash = page;
    };
    d.querySelector('button').onclick = async () => {
      const out = d.querySelector('output');
      try { await navigator.clipboard.writeText(words()); out.textContent = 'Copied. Paste it in the chat with your notes.'; } catch { out.textContent = words(); }
    };
  }
}
