/** Data-driven command surfaces. No game rules or persistence live in this module. */
export const html = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct = (value, max) => Math.max(0, Math.min(100, max ? value / max * 100 : 0));
export function resourceBar(label, value, max, note = '') {
  return `<div class="cmd-resource"><div><span>${html(label)}</span><strong>${html(value)}${max == null ? '' : `<small> / ${html(max)}</small>`}</strong></div>${max == null ? '' : `<meter min="0" max="${Math.max(1,max)}" value="${Math.max(0,value)}" aria-label="${html(label)}"></meter>`}${note ? `<small>${html(note)}</small>` : ''}</div>`;
}
export function radar(scores, effective = scores) {
  const entries = Object.entries(scores), n = entries.length;
  const point = (i, value) => { const a = i * Math.PI * 2 / n - Math.PI / 2; return [130 + Math.cos(a) * value, 118 + Math.sin(a) * value]; };
  const points = values => entries.map(([key], i) => point(i, pct(values[key], 100) * .8).join(',')).join(' ');
  return `<div class="cmd-radar"><svg viewBox="0 0 260 245" role="img" aria-label="Base and effective attributes: ${html(entries.map(([k,v])=>k+' '+v+' / '+effective[k]).join(', '))}">${[20,40,60,80].map(r=>`<polygon points="${entries.map((_,i)=>point(i,r).join(',')).join(' ')}" class="radar-grid"/>`).join('')}${entries.map(([key],i)=>{const [x,y]=point(i,104);return `<line x1="130" y1="118" x2="${point(i,80)[0]}" y2="${point(i,80)[1]}" class="radar-grid"/><text x="${x}" y="${y}" text-anchor="middle">${html(key)}</text>`}).join('')}<polygon class="radar-base" points="${points(scores)}"/><polygon class="radar-effective" points="${points(effective)}"/></svg><div class="cmd-stat-key"><span>Base</span><span>Effective</span></div></div>`;
}
export function bodyMap(c, kind) {
  const sites={Head:[150,58],Torso:[150,157],Arms:[104,200],Legs:[131,320]};
  const augmentations = (c.supplies || []).filter(row => /Cybernetics|Implants/.test(row.department || '')&&sites[c.augmentationSites?.[row.name]]);
  if (kind === 'ai') return `<svg viewBox="0 0 300 370" class="cmd-avatar-svg" aria-hidden="true"><g class="core-orbits"><circle cx="150" cy="180" r="110"/><ellipse cx="150" cy="180" rx="70" ry="120" transform="rotate(35 150 180)"/><ellipse cx="150" cy="180" rx="70" ry="120" transform="rotate(-35 150 180)"/><circle cx="150" cy="180" r="70" stroke-dasharray="3 9"/></g><path d="m150 130 44 25v50l-44 25-44-25v-50z" class="core-crystal"/><path d="m150 130v100m-44-75 44 25 44-25m-44 25v50"/><circle cx="150" cy="180" r="11" class="core-light"/></svg>`;
  return `<svg viewBox="0 0 300 420" class="cmd-avatar-svg" aria-hidden="true"><g class="body-grid"><path d="M40 80h220M40 160h220M40 240h220M40 320h220M75 30v355M150 30v355M225 30v355"/></g><g class="body-outline"><path d="M131 43q19-14 38 0l5 32-13 19h-22l-13-19zM138 96h24l33 15 9 68-18 51-7 47h-58l-7-47-18-51 9-68zM104 113l-19 8-22 90 7 59 16 1 2-62 26-48M196 113l19 8 22 90-7 59-16 1-2-62-26-48M121 277l-6 50-4 62h25l14-101 14 101h25l-4-62-6-50M109 389h29v14h-36zM162 389h29l7 14h-36z"/><path d="m119 121 31 16 31-16-5 57-26 15-26-15zM129 205h42l-6 43h-30z" class="body-armor"/><path d="M150 96v173M120 277h60M131 63h38"/></g>${augmentations.map(row=>{const [x,y]=sites[c.augmentationSites[row.name]];return `<circle cx="${x}" cy="${y}" r="6" class="augment-node"/>`}).join('')}</svg>`;
}
const jump = (label, target, sub = '') => `<button type="button" class="cmd-slot" data-sheet-jump="${target}"><span>${html(label)}</span>${sub ? `<small>${html(sub)}</small>` : ''}<b aria-hidden="true">↗</b></button>`;
export function commandDashboard(c, context) {
  const { max, klass, effective, skills, catalog, target, overseer, peers = [], armor } = context;
  const ai = c.role === 'ai', kind = overseer ? 'overseer' : ai ? 'ai' : 'operator';
  const inventory = (c.supplies || []).map(row => ({ ...row, department: catalog.get(row.name)?.system.department || 'Equipment' }));
  const cyber = inventory.filter(row => /Cybernetics|Implants/.test(row.department));
  const host = peers.find(peer => peer.id === c.host || peer.name === c.host);
  const status = [c.activeStim && `${c.activeStim} · ${c.activeStimRounds} turns`, c.temporaryHP?.value && `${c.temporaryHP.value} temporary HP · −${c.temporaryHP.decay}/turn`, c.resources.wounds && `${c.resources.wounds} Wounds`, c.resources.trace && `${c.resources.trace} Trace`].filter(Boolean);
  const trained = skills.map((s,index) => ({...s,index,rank:c.skills[s.name]||0})).filter(s=>s.rank>0);
  return `<section class="command-dashboard" data-entity="${kind}" aria-label="${kind} command dashboard">
    <div class="cmd-topline"><span>${overseer?'TACTICAL COMMAND':ai?'COGNITIVE CORE':'PERSONNEL SYSTEM'} / LIVE DOSSIER</span><span>${html(klass.name)} · LV ${c.rank}</span></div>
    <div class="cmd-layout"><div class="cmd-column">
      <section class="cmd-panel"><h3>${ai?'System resources':'Vitals & protection'}</h3>${resourceBar(ai?'Integrity':'Vitality',c.resources[ai?'integrity':'vitality'],max[ai?'integrity':'vitality'])}${resourceBar(ai?'Bandwidth':'Focus',c.resources[ai?'bandwidth':'focus'],max[ai?'bandwidth':'focus'])}${ai?resourceBar('Trace',c.resources.trace,max.trace):resourceBar('Effective Armor',armor,null,'Base '+c.resources.armor+' · Worn '+(c.wornRating??0))}${jump('Manage resources','Resources','Damage, recovery & temporary HP')}</section>
      <section class="cmd-panel"><h3>${ai?'Processing profile':'Attribute profile'}</h3>${radar(c.scores,effective)}<div class="cmd-score-list">${Object.entries(c.scores).map(([k,v])=>`<span title="Base ${v}; modifier ${effective[k]-v}">${html(k)}<b>${effective[k]}</b><small>${v} ${effective[k]-v>=0?'+':''}${effective[k]-v}</small></span>`).join('')}</div>${jump('Distribute attributes','Attributes')}</section>
    </div><div class="cmd-center"><div class="cmd-entity-stage" data-armored="${Boolean(c.loadout?.armor)}" data-core-state="${c.resources[ai?'integrity':'vitality']>0?'ready':'offline'}"><div class="cmd-stage-label">${html(c.embodiment||(ai?'AI core':'Operator body'))}<span>${html(c.path)}</span></div>${bodyMap({...c,supplies:inventory},ai?'ai':'operator')}<div class="cmd-stage-hotspots"><button type="button" data-sheet-jump="Weapons" aria-label="Manage weapon hardpoints" title="Manage weapon hardpoints">+</button><button type="button" data-sheet-jump="Inventory" aria-label="Manage armor and augmentations" title="Manage armor and augmentations">+</button></div>${c.portrait?`<img class="cmd-portrait" src="${html(c.portrait)}" alt="${html(c.name)} portrait">`:''}<div class="cmd-stage-footer"><span>${c.resources[ai?'integrity':'vitality']>0?'● OPERATIVE':'○ RECOVERY REQUIRED'}</span><strong>${html(c.name)}</strong><small>${ai?html(c.mode):'Body load · '+inventory.reduce((n,r)=>n+r.qty,0)+' stored items'}</small></div></div>
      <div class="cmd-loadout">${(c.weapons||[]).map(w=>jump(w.name,'Weapons',w.damageDice+' '+w.damageType+' · '+w.range)).join('')||jump(ai?'No readied armaments':'Weapon hardpoints','Weapons','Create or ready a weapon')}${jump(ai?'Hardware & software':c.loadout?.armor?.name||'Armor & equipment','Inventory',c.loadout?.armor?'Armor '+armor+' / '+c.loadout.armor.quality:inventory.length+' carried stacks')}${c.loadout?.armor?'<button type="button" class="cmd-unequip" data-command-unequip>Unequip armor</button>':''}${jump(ai?'Program architecture':'Augmentation map','Inventory',cyber.length+' owned augmentations')}</div>
    </div><div class="cmd-column"><section class="cmd-panel"><h3>${overseer?'Command network':ai?'Operator connection':'Deployment status'}</h3><dl class="cmd-facts">${ai?`<dt>Mode</dt><dd>${html(c.mode)}</dd><dt>Assigned host</dt><dd>${html(host?.name||c.host||'Unassigned')}</dd><dt>Link record</dt><dd>${host?'Roster host resolved':c.host?'External host recorded':'No host recorded'}</dd><dt>Backup</dt><dd>${html(c.backup||'Not recorded')}</dd>`:`<dt>Duty</dt><dd>${overseer?'Overseer':'Field team'}</dd><dt>Deployment</dt><dd>${html(c.deployment||'station')}</dd><dt>Confidence</dt><dd>${c.resources.confidence} / ${max.confidence}</dd>`}<dt>Station</dt><dd>${html(c.fleet?.station||'Unassigned')}</dd><dt>Assigned assets</dt><dd>${c.fleet?.ships?.length||0} ships</dd></dl>${jump('Configure identity & links','Configure')}${overseer?'<button type="button" class="cmd-slot" data-open-fleet data-fleet-station>Open command station ↗</button>':''}</section>
      <section class="cmd-panel"><h3>Active effects</h3><ul class="cmd-status">${status.length?status.map(s=>`<li>${html(s)}</li>`).join(''):'<li class="cmd-muted">No active tracked effects</li>'}</ul>${jump('Effects & recovery','Resources')}</section>
      <section class="cmd-panel"><h3>${ai?'Installed programs':'Learned abilities'}</h3><div class="cmd-powers">${(c.powers||[]).map((p,i)=>`<button type="button" data-known-power="${i}" ${p.system.level>c.rank||(p.system.classId&&p.system.classId!==c.classId)?'disabled':''} title="${html(p.system.description)}"><strong>${html(p.name)}</strong><small>LV ${p.system.level} · ${p.system.cost} ${ai?'BW':'Focus'}</small></button>`).join('')||'<p class="cmd-muted">No learned powers. Choose eligible options in Operations.</p>'}</div>${jump(ai?'Manage programs':'Manage abilities','Actions')}</section></div></div>
    <section class="cmd-skill-panel cmd-panel"><header><h3>Trained capabilities</h3>${jump('All skills & training','Skills')}</header><div class="cmd-skills">${trained.map(s=>`<button type="button" data-use-skill="${s.index}" title="${html(s.use)}"><span>${html(s.name)}</span><strong>${target(effective[s.attribute],s.rank)}<small> TN</small></strong><small>${html(s.attribute)} ${effective[s.attribute]} + ${s.rank}</small></button>`).join('')||'<p class="cmd-muted">No trained skills recorded.</p>'}</div></section>
    ${cyber.length?`<section class="cmd-panel"><h3>Augmentation register</h3><div class="cmd-augmentations">${cyber.map(r=>`<button type="button" data-sheet-jump="Inventory" data-rarity="${html(r.quality)}"><strong>${html(r.name)}</strong><small>${html(r.department)} · ${html(r.quality)} · Owned ${r.qty}</small></button>`).join('')}</div><div class="cmd-augmentation-mapping">${cyber.map(r=>`<label class="cmd-site">${html(r.name)} location<select data-augmentation-site="${html(r.name)}" aria-label="Map ${html(r.name)}">${["Unassigned","Head","Torso","Arms","Legs"].map(site=>`<option ${site===(c.augmentationSites?.[r.name]||"Unassigned")?"selected":""}>${site}</option>`).join("")}</select></label>`).join("")}</div><p class="cmd-muted">Owned components. Follow each component’s installation, requirements and use rules.</p></section>`:''}
    <div class="cmd-progression"><span>LEVEL ${c.rank} / 20 · ${html(c.path)}</span><progress max="20" value="${c.rank}" aria-label="Character level"></progress>${jump('Progression & specialization','Advancement')}</div>
  </section>`;
}

/** Group existing controls into named workspaces without replacing their listeners. */
export function organizeSheet(root, active = 'Overview') {
  const groups = ['Overview','Loadout','Operations','Skills','Progression','Identity','Notes'];
  const stopToTab = {Resources:'Overview',Attributes:'Overview',Weapons:'Loadout',Inventory:'Loadout',Actions:'Operations',Skills:'Skills',Advancement:'Progression',Configure:'Identity',Notes:'Notes'};
  const nav = root.querySelector('.sheet-jumps');
  if (!nav) return;
  nav.setAttribute('aria-label','Character workspaces');
  nav.innerHTML = groups.map(g=>`<button type="button" data-command-tab="${g}" aria-pressed="false">${g}</button>`).join('')+'<button type="button" data-command-tab="All" aria-pressed="false">All information</button>';
  let current = 'Overview';
  const panels = new Map(groups.map(g=>[g,document.createElement('div')]));
  for (const [g,panel] of panels) { panel.className='cmd-workspace';panel.dataset.workspace=g;panel.setAttribute('role','region');panel.setAttribute('aria-label',g); }
  for (const child of [...root.children].slice([...root.children].indexOf(nav)+1)) {
    if (child.classList.contains('sheet-actions-bottom')) continue;
    if (child.classList.contains('command-dashboard') || child.classList.contains('sheet-cockpit') || child.classList.contains('dossier-grid')) current='Overview';
    else if (child.dataset.sheetStop) current=stopToTab[child.dataset.sheetStop]||current;
    else if(child.classList.contains('rules-guide')) current='Operations';
    else if(child.classList.contains('sheet-section') && child.querySelector('#profile-mode')) current='Identity';
    panels.get(current).append(child);
  }
  for (const panel of panels.values()) nav.after(panel);
  // Appending in a separate pass preserves the intended panel order.
  for (const panel of panels.values()) root.insertBefore(panel,root.querySelector('.sheet-actions-bottom'));
  const editor=document.createElement('details');editor.className='cmd-editor';editor.innerHTML='<summary>Resource & attribute controls</summary>';
  for(const child of [...panels.get('Overview').children])if(child.matches('.sheet-cockpit,.dossier-grid'))editor.append(child);
  panels.get('Overview').append(editor);
  function activate(tab, focus=false) {
    if(!groups.includes(tab)&&tab!=='All')tab='Overview';
    root.dataset.activeCommandTab=tab;
    try{sessionStorage.setItem('astari-command-tab-'+root.dataset.profileId,tab);}catch{}
    for (const [g,panel] of panels) panel.hidden=tab!=='All'&&g!==tab;
    if(tab==='All')editor.open=true;
    for(const button of nav.querySelectorAll('[data-command-tab]'))button.setAttribute('aria-pressed',String(button.dataset.commandTab===tab));
    if(focus){const heading=panels.get(tab)?.querySelector('h3,h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}
  }
  root._activateCommandTab=activate;
  root._commandStopToTab=stopToTab;
  activate(active);
}

export function shipDashboard(ship, hull, fittings, capacities) {
  const d=ship.system.design;
  return `<section class="cmd-ship-summary" aria-label="Ship operational dashboard"><div class="cmd-topline"><span>VESSEL COMMAND / LIVE SYSTEMS</span><span>${html(hull[0])}</span></div><div class="cmd-ship-metrics">${resourceBar('Hull integrity',d.integrity,capacities.hull)}${resourceBar('Power allocated',capacities.powerUsed,capacities.power)}${resourceBar('Module blocks',capacities.blocksUsed,capacities.blocks)}${resourceBar('Online components',d.fittings.filter(f=>f.condition>0).length,d.fittings.length)}</div><div class="cmd-ship-systems">${d.fittings.map((f,i)=>`<button type="button" data-ship="bay" data-bay="${html(f.section)}" class="cmd-system" data-online="${f.condition>0}" data-rarity="${html(f.quality)}"><span>${html(f.section)}</span><strong>${html(f.module)}</strong><meter min="0" max="100" value="${f.condition}" aria-label="${html(f.module)} condition"></meter><small>${f.condition}% · ${f.condition>0?'Online':'Offline'} · ${html(f.quality)}</small></button>`).join('')||'<p class="cmd-muted">No installed components. Select a blueprint section to install a fitting.</p>'}</div>${d.combat?.active?`<p class="cmd-alert">Encounter active · Round ${d.combat.round} · ${d.combat.orders.length} pending crew orders</p>`:''}</section>`;
}

export function organizeShip(root, active='Overview') {
  const container=root.querySelector('.ship-design');if(!container)return;
  container.querySelector('.cmd-ship-tabs')?.remove();
  const names=['Overview','Components','Crew operations','Reserve & refit','Commissioning','All information'];
  const nav=document.createElement('nav');nav.className='cmd-ship-tabs';nav.setAttribute('aria-label','Ship workspaces');
  nav.innerHTML=names.map(name=>`<button type="button" data-ship-panel="${name}" aria-pressed="${name===active}">${name}</button>`).join('');
  container.querySelector('.sd-feedback').after(nav);
  let order=0;
  for(const child of container.children){
    let group;
    if(child.matches('.cmd-ship-summary,.sd-body'))group='Overview';
    else if(child.matches('.ship-combat'))group='Crew operations';
    else if(child.matches('.sd-mods,.sd-market'))group='Components';
    else if(child.matches('.sd-order'))group=order++===0?'Reserve & refit':'Commissioning';
    if(group){child.dataset.shipWorkspace=group;child.hidden=active!=='All information'&&active!==group;}
  }
}
