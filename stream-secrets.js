// Only already-discovered public entries may contain names or artwork.
// Unopened secrets have no public identifiers, names, silhouettes or code phrases.
window.renderStreamSecrets = function(data) {
  const gallery = document.getElementById('stream-secrets');
  if (!gallery) return;
  gallery.replaceChildren();
  const entries = Array.isArray(data?.revealed_secrets) ? data.revealed_secrets : [];
  const count = Math.max(Number.isInteger(data?.secret_count) ? data.secret_count : 8, entries.length);
  for (let i=0; i<count; i++) {
    const revealed = entries[i];
    const card = document.createElement('div');
    card.className = 'card secret-card' + (revealed ? ' discovered' : '');
    const art = document.createElement('div');
    art.className = 'art';
    if (revealed) {
      const color=/^#[0-9a-f]{6}$/i.test(revealed.secret_color||'')?revealed.secret_color:'#55d6a0';
      card.style.setProperty('--secret-color',color);
    }
    if (revealed?.rows && revealed?.pal) {
      art.appendChild(spriteCanvas(revealed.rows, revealed.pal, 1));
    } else {
      art.textContent = '?';
      art.style.cssText = 'height:40px;color:#55d6a0;font:24px "Press Start 2P",monospace';
    }
    const name = document.createElement('div');
    name.className = 'secret-name';
    name.textContent = revealed?.name || '???';
    const by = document.createElement('div');
    by.className = 'secret-owner';
    by.textContent = revealed?.by || 'Not discovered';
    card.title = revealed ? revealed.name + ' · discovered by ' + revealed.by : 'Unopened secret';
    card.setAttribute('aria-label',card.title);
    card.append(art,name);
    if (revealed?.command) {
      const command=document.createElement('code');command.className='secret-command';
      command.textContent=revealed.command;command.title='Command used for this catch';
      card.append(command);
    }
    card.append(by);
    if (revealed) {
      const level=document.createElement('div');level.className='secret-level';
      level.textContent=revealed.secret_label||'Secret';
      const price=document.createElement('div');price.className='secret-price';
      price.textContent=Number(revealed.price||0).toLocaleString('en-US')+' coins';
      card.append(level,price);

    }
    gallery.appendChild(card);
  }
};

// Only entries already disclosed by the server can become history rows.
window.streamSecretHistory = function(data) {
  return (Array.isArray(data?.revealed_secrets) ? data.revealed_secrets : []).map(s => ({
    fish:s.id,name:s.by,at:s.at,command:s.command||'',
    secret:{...s,collection:'stream_secret',rarity:'white',tier:'',colors:[s.secret_color,s.secret_color,s.secret_color]}
  }));
};
