// Compact collections: one full responsive row; the complete grid stays collapsed.
window.updateCollectionPreview = function(kind) {
  const gallery=document.getElementById(kind),preview=document.getElementById(kind+'-preview');
  const details=document.getElementById(kind+'-details'),count=document.getElementById(kind+'-count');
  if(!gallery||!preview||!details||!count)return;
  if(kind==='stream-secrets'&&gallery.dataset.total==='0'){
    const archive=details.querySelector('#secret-archive');
    count.textContent=(archive?.dataset.count||0)+' archived';
    preview.replaceChildren();preview.hidden=true;
    const sync=()=>{details.querySelector('summary').textContent=details.open?'Hide collection':'Show collection'};
    details.ontoggle=sync;sync();return;
  }
  const cards=[...gallery.children];
  const opened=cards.filter(card=>card.classList.contains('caught')||card.classList.contains('discovered'))
    .sort((a,b)=>Number(b.dataset.caughtAt||0)-Number(a.dataset.caughtAt||0));
  count.textContent=opened.length+' / '+(gallery.dataset.total||cards.length)+' discovered';
  const container=details.parentElement,style=getComputedStyle(container);
  const width=preview.clientWidth||container.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
  const minWidth=matchMedia('(max-width:480px)').matches?88:112;
  const capacity=Math.max(1,Math.floor((width+6)/(minWidth+6)));
  preview.dataset.capacity=capacity;
  preview.style.setProperty('--preview-columns',Math.max(1,Math.min(capacity,opened.length)));
  preview.replaceChildren();
  for(const card of opened.slice(0,capacity)){
    const clone=card.cloneNode(true),src=[...card.querySelectorAll('canvas')],dst=[...clone.querySelectorAll('canvas')];
    src.forEach((canvas,i)=>dst[i].getContext('2d').drawImage(canvas,0,0));
    preview.append(clone);
  }
  if(!opened.length){const empty=document.createElement('span');empty.className='collection-empty';empty.textContent='No discoveries yet';preview.append(empty);}
  const sync=()=>{preview.hidden=details.open;};
  sync();
  const summary=details.querySelector('summary');summary.textContent=details.open?'Hide collection':'Show collection';
  details.ontoggle=()=>{sync();summary.textContent=details.open?'Hide collection':'Show collection';};
  if(!preview._collectionObserver){
    let lastWidth=width;
    preview._collectionObserver=new ResizeObserver(entries=>{
      const current=entries[0].contentRect.width;
      if(current>0&&Math.abs(current-lastWidth)>1){lastWidth=current;updateCollectionPreview(kind);}
    });
    preview._collectionObserver.observe(container);
  }
};

// Only already-discovered public entries may contain names or artwork.
// Unopened secrets have no public identifiers, names, silhouettes or code phrases.
// Snapshots made before the edition field was added belong to the first collection.
window.splitStreamSecrets = function(data) {
  const all=Array.isArray(data?.revealed_secrets)?data.revealed_secrets:[];
  const archive=[],current=[],seen=new Set();
  for(const entry of all){
    if(!entry?.id||!entry.by||seen.has(entry.id)||entry.preview)continue;
    seen.add(entry.id);
    (data.secret_edition>=2&&!entry.archived?current:archive).push(entry);
  }
  return {current,archive,total:data?.secret_edition>=2?Math.max(current.length,data.secret_count||0):0};
};
window.fillSecretArchive = function(target,entries) {
  if(!target)return;
  target.hidden=!entries.length;
  target.dataset.count=entries.length;
  const summary=target.querySelector('summary'),grid=target.querySelector('.legends');
  summary.textContent='Archive · '+entries.length;
  const draw=()=>{
    if(!target.open||grid.childElementCount)return;
    const fragment=document.createDocumentFragment();
    for(const entry of [...entries].sort((a,b)=>b.at-a.at))fragment.append(streamSecretCard(entry));
    grid.append(fragment);
  };
  grid.replaceChildren();
  target.ontoggle=draw;draw();
};
window.renderStreamSecrets = function(data) {
  const gallery = document.getElementById('stream-secrets');
  if (!gallery) return;
  gallery.replaceChildren();
  const {current:entries,archive,total:count}=splitStreamSecrets(data);
  fillSecretArchive(document.getElementById('secret-archive'),archive);
  for(const entry of [...entries].sort((a,b)=>b.at-a.at))gallery.append(streamSecretCard(entry));
  if(typeof locked==='function')locked('stream-secrets',count);
  else updateCollectionPreview('stream-secrets');
};

// Only entries already disclosed by the server can become history rows.
window.streamSecretHistory = function(data) {
  return splitStreamSecrets(data).current.map(s => ({
    fish:s.id,name:s.by,at:s.at,command:s.command||'',
    secret:{...s,collection:'stream_secret',rarity:'white',tier:'',colors:[s.secret_color,s.secret_color,s.secret_color]}
  }));
};

// All-time secret rewards use the stored payment on each disclosed catch.
// Current catalog prices, wallet balances and ordinary fishing totals are irrelevant.
window.streamSecretLeaderboards = function(data) {
  const players=new Map();
  for(const p of (Array.isArray(data?.players)?data.players:[])) {
    for(const key of [p.login,p.name])if(key)players.set(String(key).trim().toLowerCase(),p);
  }
  const totals=new Map(),seen=new Set();
  for(const secret of splitStreamSecrets(data).current) {
    if(!secret?.id||!secret.by||seen.has(secret.id))continue;
    seen.add(secret.id);
    const owner=String(secret.login||secret.by).trim().toLowerCase();
    if(!owner)continue;
    const player=players.get(owner),login=String(player?.login||owner).toLowerCase();
    let row=totals.get(login);
    if(!row){row={login,name:player?.name||secret.by,secret_coins:0,secret_count:0};totals.set(login,row);}
    row.secret_count++;
    const paid=Number(secret.price);
    if(Number.isSafeInteger(paid)&&paid>=0)row.secret_coins+=paid;
  }
  const rows=[...totals.values()],tie=(a,b)=>a.login.localeCompare(b.login);
  return {
    coins:[...rows].sort((a,b)=>b.secret_coins-a.secret_coins||b.secret_count-a.secret_count||tie(a,b)),
    solved:[...rows].sort((a,b)=>b.secret_count-a.secret_count||b.secret_coins-a.secret_coins||tie(a,b))
  };
};

window.streamSecretCard = function(revealed) {
    const card = document.createElement('div');
    card.className = 'card secret-card' + (revealed ? ' discovered' : '');
    if(revealed){card.dataset.caughtAt=revealed.at||0;card.dataset.art=revealed.id}
    const art = document.createElement('div');
    art.className = 'art';
    if (revealed) {
      const color=/^#[0-9a-f]{6}$/i.test(revealed.secret_color||'')?revealed.secret_color:'#55d6a0';
      card.style.setProperty('--secret-color',color);
    }
    if (revealed?.rows && revealed?.pal) {
      art.appendChild(spriteCanvas(revealed.rows, revealed.pal, 2));
    } else {
      art.textContent = '?';
      art.style.cssText = 'height:96px;color:#55d6a0;font:24px "Press Start 2P",monospace';
    }
    const name = document.createElement('div');
    name.className = 'secret-name';
    name.textContent = revealed?.name || '???';
    const by = document.createElement(revealed?'a':'div');
    if(revealed)by.href='?u='+encodeURIComponent(revealed.login||revealed.by.toLowerCase());
    by.className = 'secret-owner user';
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
      card.append(level);

    }
    return card;
};

// Match only disclosed catches belonging to this player; never show unowned slots.
window.streamSecretsForPlayer = function(data,player,archived=false) {
  const keys=new Set([player?.login,player?.name].filter(Boolean).map(s=>String(s).trim().toLowerCase()));
  const seen=new Set();
  return splitStreamSecrets(data)[archived?'archive':'current'].filter(s=>{
    if(!s?.id||!s.by||seen.has(s.id))return false;
    const owner=String(s.login||s.by).trim().toLowerCase();
    if(s.login?owner!==String(player?.login||'').toLowerCase():!keys.has(owner))return false;
    seen.add(s.id);return true;
  }).sort((a,b)=>Number(b.at||0)-Number(a.at||0));
};
