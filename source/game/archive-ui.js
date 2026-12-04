import {groups,grades,escapeHTML as E,plain,buildEntries,onShelf,groupName,compatibility,statRows,compareFamily,numericFacts,normalizePersonal,mergePublished,publicPublication,safeImage} from './archive-data.js';
import {effectMarkup,guideMarkup,equipmentGuide,powerGuide,skillGuide} from './rules-guide.js';
import {renderAppearance} from './appearance-visual.js';
import {openArchiveManager} from './archive-manager.js';

const icon=e=>e.category==='enemy'?'enemy':e.category==='program'?'chip':e.category==='ability'?'ability':e.category.endsWith('-skills')?'skills':e.category==='ship-module'?'turret':e.source?.type==='weapon'?'ranged':e.source?.type==='armor'?'suit':/Cybernetics|Implants/.test(e.source?.system.department)?'implant':e.source?.system.department==='Medical'?'medical':'case';
const pict=e=>e.image||safeImage(e.source?.img);
const glyph=e=>`<i class="stock-illustration stock-${icon(e)}" aria-hidden="true"></i>`;
export function entryDetails(e,api,grade,actions=''){
  const source=e.source,s=source?.system,character=api.character?.(),access=compatibility(e,character,{powerLimit:api.powerLimit?.(character)});
  const guide=s?['program','ability'].includes(e.category)?powerGuide(source):['equipment','ship-module'].includes(e.category)?equipmentGuide(source,api.market.detail(source,grade||s.stockGrade||'Regular')):null:e.sourceSkill?skillGuide(e.sourceSkill,e.role):null;
  return `<div class="archive-detail" data-record="${E(e.id)}"><div class="archive-detail-art">${pict(e)?`<img data-archive-image src="${E(pict(e))}" alt="${E(e.name)} illustration" loading="lazy" referrerpolicy="no-referrer">`:''}${glyph(e)}</div><p class="eyebrow">${E(e.groupLabel||groupName(e.groupId))} / ${E(s?.department||e.category)}</p><h2>${E(e.name)}</h2>${e.updatedAt?`<small>Updated ${E(e.updatedAt.slice(0,10))} UTC</small>`:''}<dl class="archive-facts">${statRows(e,api.market,grade).map(([k,v])=>`<dt>${E(k)}</dt><dd>${E(v)}</dd>`).join('')}</dl>${effectMarkup(e.description||'No description supplied for this reference.')}${api.damageEffects?.[s?.damageType]?'<details><summary>Damage type: '+E(s.damageType)+'</summary><p>'+E(api.damageEffects[s.damageType])+'</p></details>':''}${guide?guideMarkup(guide,e.sourceSkill?'When and how to roll':'Use at the table'):''}${e.requirement&&!s?`<p><b>Requires</b> ${E(e.requirement)}</p>`:''}${e.unlock?`<p><b>Discovery note</b> ${E(e.unlock)}</p>`:''}<section class="archive-compatibility" data-state="${access.state}"><h3>${access.state==='blocked'?'Requirements not met':access.state==='eligible'?'Character requirements checked':'Context & compatibility'}</h3><ul>${access.reasons.map(r=>`<li>${E(r)}</li>`).join('')}</ul><p>Cosmetic body and AI forms do not change gameplay requirements.</p></section>${actions}</div>`;
}

export function createCompendiumArchive(api){
  const root=document.getElementById('compendium-view'),$=id=>root.querySelector('#'+id),workbench=root.querySelector('.archive-workbench');
  const base=buildEntries(api.entries,api.extraEntries||[]);let entries=[],index=new Map(),publishedCategories=[],publicKey='',personal=normalizePersonal(api.getPersonal()),page=0,selected='',grade='',lastFilter='',mode='home',personalFilter='',compare=[],lastCharacter='',lastPreviewKey='';
  const filterIds=['compendium-search','compendium-category','compendium-grade','compendium-department','compendium-facet','compendium-intent','enemy-faction','enemy-kind','archive-compatibility','archive-level','archive-price','archive-availability'];
  const value=id=>$(id).value;
  const status=(s,error=false)=>{$('archive-status').textContent=s;$('archive-status').dataset.error=String(error);};
  const persist=()=>{api.setPersonal(personal);};
  function refresh(){
    const published=api.getPublic?.()||{entries:[]},key=JSON.stringify(published);if(key===publicKey&&entries.length)return;
    publicKey=key;let safePublished;try{safePublished=publicPublication(published);}catch{safePublished={entries:[],categories:[]};}publishedCategories=safePublished.categories;entries=mergePublished(base,safePublished);index=new Map(entries.map(e=>[e.id,e]));
    const categories=[['','All entries'],['equipment','All equipment'],...groups.flatMap(g=>[[g.id,g.name],...g.children.filter(([id])=>entries.some(e=>onShelf(e,id)))]),...publishedCategories.map(c=>[c.id,c.name])];
    const prior=value('compendium-category');$('compendium-category').innerHTML=categories.map(([id,name])=>`<option value="${E(id)}">${E(name)}</option>`).join('');$('compendium-category').value=prior;
    const depts=[...new Set(entries.map(e=>e.source?.system.department).filter(Boolean))].sort();$('compendium-department').innerHTML='<option value="">All departments</option>'+depts.map(d=>`<option>${E(d)}</option>`).join('');
    const facets=[...new Set(entries.flatMap(e=>[e.source?.system.damageType,e.source?.system.construction,e.source?.system.shieldMechanism]).filter(Boolean))].sort();$('compendium-facet').innerHTML='<option value="">All specifications</option>'+facets.map(d=>`<option>${E(d)}</option>`).join('');
    navigation();
  }
  function navigation(){
    const nav=$('collection-list'),open=new Set([...nav.querySelectorAll('details[open]')].map(n=>n.dataset.group));
    const button=(id,name)=>`<button type="button" data-shelf="${E(id)}" aria-pressed="${value('compendium-category')===id}"><span>${E(name)}</span><small>${entries.filter(e=>onShelf(e,id)).length}</small></button>`;
    const customChildren=parent=>publishedCategories.filter(c=>c.parent===parent&&entries.some(e=>onShelf(e,c.id))).map(c=>'<details data-group="'+E(c.id)+'" '+(open.has(c.id)?'open':'')+'><summary>'+E(c.name)+'</summary>'+button(c.id,'Browse '+c.name)+customChildren(c.id)+'</details>').join('');
    nav.innerHTML=button('','All entries')+button('equipment','All equipment')+groups.filter(g=>entries.some(e=>onShelf(e,g.id))).map(g=>`<details data-group="${g.id}" ${open.has(g.id)?'open':''}><summary><i class="stock-illustration stock-${g.icon}" aria-hidden="true"></i>${E(g.name)}<small>${entries.filter(e=>onShelf(e,g.id)).length}</small></summary><button type="button" data-archive-group="${g.id}">Browse collection ↗</button>${g.children.filter(([id])=>entries.some(e=>onShelf(e,id))).map(([id,name])=>button(id,name)+customChildren(id)).join('')}${customChildren(g.id)}</details>`).join('');
    nav.insertAdjacentHTML('beforeend',customChildren(''));
    personalNavigation();
  }
  function personalNavigation(){
    const count=ids=>ids.filter(id=>index.has(id)).length;
    $('archive-personal-nav').innerHTML=`<h3>YOUR ARCHIVE</h3>${[['favorites','Favorites',personal.favorites],['bookmarks','Bookmarks',personal.bookmarks],['wishlist','Equipment wishlist',personal.wishlist],['recent','Recently viewed',personal.history.map(h=>h.id)]].map(([id,label,ids])=>`<button type="button" data-personal="${id}">${label}<small>${count(ids)}</small></button>`).join('')}<h3>PERSONAL COLLECTIONS</h3>${personal.collections.map(c=>`<button type="button" data-personal="${E(c.id)}">${E(c.name)}<small>${count(c.ids)}</small></button>`).join('')}<button type="button" data-archive-action="collection-new">+ New collection</button>`;
  }
  function choose(id,remember=true){
    if(!index.has(id)){status('This record is unavailable.');return false;}selected=id;grade=value('compendium-grade')||index.get(id).source?.system.stockGrade||'Regular';
    if(remember){const prior=personal.history.find(h=>h.id===id);personal.history=[{id,count:(prior?.count||0)+1,at:new Date().toISOString()},...personal.history.filter(h=>h.id!==id)].slice(0,100);persist();personalNavigation();}
    const url=new URL(location.href);url.searchParams.set('codex',id);history.replaceState(history.state,'',url);preview();return true;
  }
  function card(e){
    const s=e.source?.system,c=api.character(),access=compatibility(e,c,{powerLimit:api.powerLimit?.(c)}),q=value('compendium-grade')||s?.stockGrade||'Regular';
    const brief=s&&['equipment','ship-module'].includes(e.category)?api.market.detail(e.source,q):e.category==='enemy'?e.dice+' '+e.dtype+' · TN '+e.tn:s&&['ability','program'].includes(e.category)?'Level '+s.level+' · '+s.cost+(e.category==='program'?' BW':' Focus')+' · '+s.timing:e.detail||e.description;
    return `<article class="compendium-entry archive-card" data-kind="${E(e.category)}" data-department="${E(s?.department||e.category)}" data-entry="${E(e.id)}" data-selected="${selected===e.id}"><button type="button" class="archive-card-open" data-open-entry="${E(e.id)}" aria-label="Inspect ${E(e.name)}"><div class="stock-heading">${glyph(e)}<div><small>${E(s?.department||groupName(e.groupId))}${s?.stockGrade?' · '+E(q):''}</small><h2>${E(e.name)}</h2></div></div><p class="archive-card-stat">${E(brief)}</p><p class="archive-card-description">${E(e.description)}</p><span class="archive-card-compat" data-state="${access.state}">${access.owned?'Owned · ':''}${access.state==='blocked'?'Requirements not met':access.state==='eligible'?'Requirements checked':'Context check'}</span></button>${s?.recoveryAmount||s?.temporaryAmount?`<div class="codex-quickstats"><div><small>${s.temporaryAmount?'TEMP HP':'RECOVERY'}</small><strong>+${s.temporaryAmount||s.recoveryAmount} ${s.recoveryTrack==='integrity'?'Integrity':'HP'}</strong></div></div>`:''}<footer><button type="button" data-favorite="${E(e.id)}" aria-pressed="${personal.favorites.includes(e.id)}" aria-label="Favorite ${E(e.name)}">${personal.favorites.includes(e.id)?'★':'☆'}</button>${compareFamily(e)?`<button type="button" data-compare="${E(e.id)}">Compare +</button>`:'<span>REFERENCE</span>'}</footer></article>`;
  }
  function dashboard(){
    const c=api.character(),links=(list,empty)=>list.length?`<div class="archive-quick-records">${list.slice(0,5).map(e=>`<button type="button" data-open-entry="${e.id}">${glyph(e)}<span>${E(e.name)}<small>${E(groupName(e.groupId))}</small></span></button>`).join('')}</div>`:`<p class="archive-note">${empty}</p>`;
    const recent=personal.history.map(h=>index.get(h.id)).filter(Boolean),favorite=personal.favorites.map(id=>index.get(id)).filter(Boolean),added=entries.filter(e=>e.createdAt).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)),updated=entries.filter(e=>e.updatedAt).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));
    const recommended=c?entries.filter(e=>['ability','program'].includes(e.category)&&compatibility(e,c,{powerLimit:api.powerLimit(c)}).state==='eligible').slice(0,5):[];
    const featured=entries.filter(e=>e.source?.system.recoveryAmount||e.source?.system.temporaryAmount).slice(0,5);
    $('archive-dashboard').innerHTML=`<div class="archive-dashboard-intro"><span>GALACTIC KNOWLEDGE NETWORK</span><h2>Find what you need.<br><em>Know how to use it.</em></h2><p>${entries.length} references connected to your campaign's rules and equipment.</p></div><div class="archive-category-cards">${groups.filter(g=>entries.some(e=>onShelf(e,g.id))).map(g=>`<button type="button" data-archive-group="${g.id}"><i class="stock-illustration stock-${g.icon}" aria-hidden="true"></i><strong>${E(g.name)}</strong><p>${E(g.description)}</p><span>${entries.filter(e=>onShelf(e,g.id)).length} entries ↗</span></button>`).join('')}</div><div class="archive-dashboard-lists"><section><h3>Recently viewed</h3>${links(recent,'Open a record to build your viewing history.')}</section><section><h3>Favorites</h3>${links(favorite,'Use the star on any record to keep it here.')}</section><section><h3>${c?'For '+E(c.name):'Character recommendations'}</h3>${links(recommended,'Select a character to see eligible abilities and programs.')}</section><section><h3>Featured field technology</h3>${links(featured,'No field technology is indexed.')}</section><section><h3>Recently added</h3>${links(added,'Built-in records have no authored dates. Dated campaign publications appear here.')}</section><section><h3>Recently updated</h3>${links(updated,'No dated campaign updates are available.')}</section></div>`;
  }
  function related(e){
    const s=e.source?.system||{},text=plain(e.description+' '+s.requirement);
    return entries.filter(r=>r.id!==e.id&&(r.sourceSkill&&(r.sourceSkill.name===s.skill||text.includes(plain(r.name)))||r.source?.system.classId&&r.source.system.classId===s.classId||r.groupId===e.groupId)).sort((a,b)=>Number(Boolean(b.sourceSkill))-Number(Boolean(a.sourceSkill))).slice(0,6);
  }
  function preview(){
    const e=index.get(selected);if(!e){lastPreviewKey='';$('archive-preview-content').innerHTML='<div class="archive-preview-empty"><span>◇</span><h2>Select a record</h2><p>Open an entry to inspect its effects and requirements.</p></div>';return;}
    const s=e.source?.system,c=api.character(),access=compatibility(e,c,{powerLimit:api.powerLimit?.(c)}),isStock=s&&['equipment','ship-module'].includes(e.category),ownedStock=(c?.supplies||[]).some(r=>r.name===e.source?.name&&r.quality===grade&&r.qty>0),ownedArmor=ownedStock&&e.source?.type==='armor',ownedWeapon=ownedStock&&e.source?.type==='weapon'&&!(c?.weapons||[]).some(w=>w.name===e.source.name&&w.quality===grade);
    const controls=`${isStock?`<label>Preview grade<select id="archive-preview-grade">${api.market.allowed(e.source).map(q=>`<option ${q===grade?'selected':''}>${E(q)}</option>`).join('')}</select></label>`:''}<div class="archive-record-actions"><button type="button" data-favorite="${e.id}" aria-pressed="${personal.favorites.includes(e.id)}">${personal.favorites.includes(e.id)?'★ Favorited':'☆ Favorite'}</button><button type="button" data-bookmark="${e.id}" aria-pressed="${personal.bookmarks.includes(e.id)}">Bookmark</button>${compareFamily(e)?`<button type="button" data-compare="${e.id}">Compare +</button><button type="button" data-archive-action="compare-equipped">Compare with equipped</button>`:''}<button type="button" data-wishlist="${e.id}" aria-pressed="${personal.wishlist.includes(e.id)}">Wishlist</button><button type="button" data-archive-action="copy-link">Copy link</button></div>${personal.collections.length?`<label>Add reference to collection<select id="archive-add-collection"><option value="">Choose a collection</option>${personal.collections.map(c=>`<option value="${E(c.id)}">${E(c.name)}</option>`).join('')}</select></label>`:'<button type="button" data-archive-action="collection-new">Create a personal collection</button>'}<div class="archive-mechanical-actions">${c&&isStock&&e.category!=='ship-module'?'<button type="button" data-archive-action="appearance-preview">Preview on character</button>':''}${isStock&&e.category!=='ship-module'?'<button type="button" data-archive-action="shop">Find in equipment shop</button>':''}${e.category==='ship-module'?'<button type="button" data-archive-action="shipyard">Inspect in shipyard</button>':''}${ownedArmor||ownedWeapon?`<button type="button" data-archive-action="equip" ${access.state==='blocked'?'disabled':''}>${ownedArmor?'Equip owned armor':'Ready owned weapon'}</button>`:''}${s&&['ability','program'].includes(e.category)&&!access.known?`<button type="button" data-archive-action="learn" ${!c||access.state==='blocked'?'disabled':''}>Learn ${e.category==='program'?'program':'ability'}</button>`:''}${e.sourceSkill?`<button type="button" data-archive-action="skill" ${!c||access.state==='blocked'?'disabled':''}>Set skill roll</button>`:''}${e.link?`<a class="button" href="#${E(e.link)}">Open full reference ↗</a>`:''}${e.category==='enemy'?'<button type="button" data-archive-action="enemy-pdf">Download stat block</button>':''}${api.canManage()?'<button type="button" data-archive-action="edit-entry">Edit reference</button>':''}</div><p class="archive-note">Inspecting a record does not grant ownership. Equipment and learned powers use the existing character rules.</p><section class="archive-related"><h3>Related references</h3>${related(e).map(r=>`<button type="button" data-open-entry="${r.id}">${E(r.name)} ↗</button>`).join('')||'<p>No related references are indexed.</p>'}</section>`;
    $('archive-preview-content').innerHTML=entryDetails(e,api,grade,controls);const key=e.id+'|'+grade;if(lastPreviewKey!==key)root.querySelector('.archive-preview').scrollTop=0;lastPreviewKey=key;
  }
  function filtered(){
    const q=plain(value('compendium-search')).trim().split(/\s+/).filter(Boolean),cat=value('compendium-category'),c=api.character(),ids=personalFilter==='recent'?personal.history.map(h=>h.id):personal[personalFilter]||personal.collections.find(c=>c.id===personalFilter)?.ids;
    return entries.filter(e=>{
      const s=e.source?.system||{},isStock=Boolean(e.source)&&['equipment','ship-module'].includes(e.category);
      if(ids&&!ids.includes(e.id)||!onShelf(e,cat)||!q.every(t=>e.search.includes(t)))return false;
      if(value('compendium-department')&&s.department!==value('compendium-department'))return false;
      if(value('compendium-facet')&&![s.damageType,s.construction,s.shieldMechanism].includes(value('compendium-facet')))return false;
      if(value('compendium-grade')&&(!isStock||( $('compendium-native').checked?s.stockGrade!==value('compendium-grade'):!api.market.allowed(e.source).includes(value('compendium-grade')))))return false;
      if(value('compendium-intent')&&(!e.sourceSkill||!api.skillGoals(e.name).includes(value('compendium-intent'))))return false;
      if(value('enemy-faction')&&!plain(e.faction).includes(plain(value('enemy-faction')))||value('enemy-kind')&&!plain(e.kind).includes(plain(value('enemy-kind'))))return false;
      if(value('archive-level')&&!(s.level!=null&&s.level<=Number(value('archive-level'))))return false;
      if(value('archive-price')&&(!isStock||api.market.price(e.source,value('compendium-grade')||s.stockGrade)>Number(value('archive-price'))))return false;
      const access=compatibility(e,c,{powerLimit:api.powerLimit?.(c)}),compat=value('archive-compatibility');
      if(compat==='selected'&&(!c||access.state==='blocked')||compat==='ai'&&!(e.category==='program'||e.role==='ai'||/AI|software|Data chips/.test(s.department)||s.recoveryTrack==='integrity')||compat==='crew'&&(e.category==='program'||e.role==='ai'||s.recoveryTrack==='integrity')||compat==='ship'&&e.category!=='ship-module'||compat==='overseer'&&!(e.category==='overseer-actions'||e.groupId==='software'||e.groupId==='disciplines'||e.groupId==='utilities'))return false;
      const available=value('archive-availability');if(available==='stock'&&(!isStock||s.stockGrade==='Archeo-tech')||available==='recovered'&&s.stockGrade!=='Archeo-tech'||available==='owned'&&!access.owned)return false;
      return true;
    });
  }
  function sort(list){
    const sort=value('archive-sort'),num=(e,key)=>{const s=e.source?.system||{};if(key==='price')return e.source&&['equipment','ship-module'].includes(e.category)?api.market.price(e.source,value('compendium-grade')||s.stockGrade):Infinity;if(key==='damage')return e.source?.type==='weapon'?-api.market.stats(e.source,value('compendium-grade')||s.stockGrade).base:Infinity;if(key==='defense')return e.source?.type==='armor'?-api.market.stats(e.source,value('compendium-grade')||s.stockGrade).rating:Infinity;if(key==='level')return s.level??Infinity;if(key==='rarity')return -grades.indexOf(s.stockGrade);if(key==='views')return -(personal.history.find(h=>h.id===e.id)?.count||0);return 0;};
    const query=plain(value('compendium-search')).trim(),rank=e=>plain(e.name)===query?0:plain(e.name).startsWith(query)?1:plain(e.name).includes(query)?2:3;
    if(sort==='name'&&query)return list.sort((a,b)=>rank(a)-rank(b)||a.name.localeCompare(b.name));
    return list.sort((a,b)=>sort==='added'||sort==='updated'?(b[sort==='added'?'createdAt':'updatedAt']||'').localeCompare(a[sort==='added'?'createdAt':'updatedAt']||'')||a.name.localeCompare(b.name):num(a,sort)-num(b,sort)||a.name.localeCompare(b.name));
  }
  function render(){
    refresh();personal=normalizePersonal(api.getPersonal());const characterId=api.character()?.id||'';if(lastCharacter!==characterId){compare=compare.filter(r=>!r.equipped);lastCharacter=characterId;}
    const active=filterIds.filter(id=>value(id)),fingerprint=JSON.stringify(active.map(id=>[id,value(id)]).concat([['sort',value('archive-sort')],['personal',personalFilter],['native',$('compendium-native').checked]]));
    if(fingerprint!==lastFilter){page=0;lastFilter=fingerprint;if(active.length||personalFilter)mode='browse';}
    const matches=sort(filtered());api.onResults?.(matches);const pages=Math.max(1,Math.ceil(matches.length/24));page=Math.max(0,Math.min(page,pages-1));const slice=matches.slice(page*24,page*24+24);
    $('archive-total').textContent=entries.length+' indexed records';$('archive-manage').hidden=!api.canManage();
    const personalName=personalFilter?({favorites:'Favorites',bookmarks:'Bookmarks',wishlist:'Equipment wishlist',recent:'Recently viewed'}[personalFilter]||personal.collections.find(c=>c.id===personalFilter)?.name):'';
    $('archive-active').textContent=personalName||publishedCategories.find(c=>c.id===value('compendium-category'))?.name||groupName(value('compendium-category'));
    if(!value('compendium-category')&&!personalName)$('archive-active').textContent='All entries';
    $('compendium-count').textContent=matches.length+' entries · '+(mode==='home'?'Archive dashboard':matches.length?'Showing '+(page*24+1)+'–'+(page*24+slice.length):'No matches');
    $('archive-filter-summary').textContent=active.length?' · '+active.length+' active':'';
    $('archive-active-filters').innerHTML=active.map(id=>`<button type="button" data-clear-filter="${id}">${E(value(id))} ×</button>`).join('')+(personalName?`<button type="button" data-archive-action="clear-personal">${E(personalName)} ×</button>`:'')+(personal.collections.some(c=>c.id===personalFilter)?'<button type="button" data-archive-action="collection-rename">Rename collection</button><button type="button" data-archive-action="collection-delete">Delete collection</button><button type="button" data-archive-action="collection-remove">Remove selected reference</button>':'');
    $('catalog-reset').hidden=!active.length&&!personalFilter;
    workbench.dataset.mode=mode;$('archive-dashboard').hidden=mode!=='home';$('compendium-entries').hidden=mode==='home';$('library-page').parentElement.hidden=mode==='home'||pages<=1;
    if(mode==='home'){dashboard();$('compendium-entries').innerHTML='';}
    else{if(!slice.some(e=>e.id===selected)){if(slice.length)choose(slice[0].id,false);else selected='';}$('compendium-entries').dataset.view=personal.view;$('compendium-entries').innerHTML=slice.map(card).join('')||'<div class="filter-empty"><h2>No matching records</h2><p>Try fewer filters or a shorter search.</p><button type="button" data-reset-catalog>Clear filters</button></div>';}
    $('library-page').textContent='Page '+(page+1)+' of '+pages;$('library-prev').disabled=page===0;$('market-more').disabled=page>=pages-1;
    const enemyView=['enemy','creature'].includes(value('compendium-category'));$('enemy-book-pdf').hidden=$('enemy-rules').hidden=!enemyView;
    for(const b of root.querySelectorAll('[data-archive-view]'))b.setAttribute('aria-pressed',String(b.dataset.archiveView===personal.view));
    for(const b of root.querySelectorAll('[data-shelf]'))b.setAttribute('aria-pressed',String(b.dataset.shelf===value('compendium-category')));
    if(selected&&!index.has(selected))selected='';preview();
    comparisonTray();
  }
  function reset(){for(const id of filterIds)$(id).value='';$('compendium-native').checked=false;personalFilter='';page=0;mode='browse';render();}
  function browse(shelf){reset();$('compendium-category').value=shelf;mode='browse';render();panel('browser');}
  function panel(name){workbench.dataset.panel=name;if(matchMedia('(max-width:1100px)').matches)workbench.scrollIntoView({block:'start'});for(const b of root.querySelectorAll('[data-archive-panel]'))b.setAttribute('aria-pressed',String(b.dataset.archivePanel===name));}
  function toggleList(list,id){if(!index.has(id))return;personal[list]=personal[list].includes(id)?personal[list].filter(x=>x!==id):[...personal[list],id];persist();personalNavigation();if(mode==='home')dashboard();else render();preview();}
  function addCompare(e,equipped=false,q=grade){
    if(!compareFamily(e))return status('This reference has no comparable equipment statistics.');
    if(compare.length&&compareFamily(compare[0].entry)!==compareFamily(e))return status('Compare items in the same equipment or program family.',true);
    if(compare.length>=4)return status('Compare up to four records at a time.',true);
    if(!compare.some(r=>r.entry.id===e.id&&r.grade===q))compare.push({entry:e,grade:q||e.source?.system.stockGrade||'Regular',equipped});comparisonTray();
  }
  function comparisonTray(){compare=compare.filter(r=>r.equipped||index.has(r.entry.id));const tray=$('archive-compare-tray');tray.hidden=!compare.length;tray.innerHTML=`<span>COMPARE ${compare.length} / 4</span>${compare.map((r,i)=>`<button type="button" data-remove-compare="${i}">${E(r.entry.name)} ×</button>`).join('')}<button type="button" data-archive-action="compare-open" ${compare.length<2?'disabled':''}>Open comparison</button><button type="button" data-archive-action="compare-clear">Clear</button>`;}
  function showComparison(){
    if(compare.length<2)return;const rows=compare.map(r=>numericFacts(r.entry,api.market,r.grade)),keys=[...new Set(rows.flatMap(Object.keys))],dialog=document.createElement('dialog');dialog.className='archive-comparison';dialog.id='archive-comparison';
    dialog.innerHTML=`<header><h2>Compare ${E(compareFamily(compare[0].entry))}</h2><button type="button" data-close-compare>Close</button></header><p>Differences are relative to the first column. Higher costs and requirements are not benefits.</p><div class="table-scroll"><table><thead><tr><th>Statistic</th>${compare.map(r=>`<th>${E(r.entry.name)}${r.equipped?' · Equipped':''}<small>${E(r.grade)}</small></th>`).join('')}</tr></thead><tbody>${keys.map(key=>`<tr><th>${E(key)}</th>${rows.map((r,i)=>{const v=r[key],delta=i&&v!=null&&rows[0][key]!=null?v-rows[0][key]:null;return `<td>${v??'Not specified'}${delta!=null?`<span class="archive-delta">${delta>0?'↑ +':delta<0?'↓ ': '= '}${delta}${delta===0?' unchanged':delta>0?' higher':' lower'}</span>`:''}</td>`}).join('')}</tr>`).join('')}<tr><th>Requirements</th>${compare.map(r=>`<td>${E(r.entry.source?.system.requirement||'Follow the stated effect')}</td>`).join('')}</tr><tr><th>Effects & tradeoffs</th>${compare.map(r=>`<td>${E(r.entry.description)}</td>`).join('')}</tr><tr><th>Character compatibility</th>${compare.map(r=>`<td>${E(compatibility(r.entry,api.character(),{powerLimit:api.powerLimit?.(api.character())}).reasons.join(' '))}</td>`).join('')}</tr></tbody></table></div>`;
    dialog.querySelector('[data-close-compare]').onclick=()=>dialog.close();dialog.addEventListener('close',()=>dialog.remove(),{once:true});document.body.append(dialog);dialog.showModal();
  }
  function appearancePreview(e){
    const c=structuredClone(api.character());if(!c||!e?.source)return;
    const source=e.source,stats=api.market.stats(source,grade);
    if(source.type==='armor')c.loadout={...c.loadout,armor:{name:source.name,quality:grade}};
    else if(source.type==='weapon')c.weapons=[{...source.system,...stats,name:source.name,quality:grade}];
    else c.supplies=[...(c.supplies||[]),{name:source.name,quality:grade,qty:1}];
    const dialog=document.createElement('dialog');dialog.className='archive-appearance-preview';
    dialog.innerHTML='<header><h2>Appearance preview</h2><button type="button" data-preview-close>Close</button></header><p>'+E(e.name)+' / '+E(grade)+'</p><div data-preview-figure></div><nav aria-label="Preview angle"><button type="button" data-preview-angle="front">Front</button><button type="button" data-preview-angle="profile">Profile</button><button type="button" data-preview-angle="back">Back</button></nav><p>Compatible cosmetic overlays only. Your inventory, equipment and statistics are unchanged.</p>';
    const draw=view=>{dialog.querySelector('[data-preview-figure]').innerHTML=renderAppearance(c,{view,idPrefix:'archive-fit'});};
    dialog.onclick=event=>{const b=event.target.closest('button');if(b?.hasAttribute('data-preview-close'))dialog.close();if(b?.dataset.previewAngle)draw(b.dataset.previewAngle);};
    dialog.onclose=()=>dialog.remove();document.body.append(dialog);draw('front');dialog.showModal();
  }
  function collectionDialog(rename=false){
    const current=personal.collections.find(c=>c.id===personalFilter),dialog=document.createElement('dialog');dialog.className='archive-collection-dialog';dialog.innerHTML=`<form><h2>${rename?'Rename':'Create'} personal collection</h2><label>Collection name<input name="collectionName" required maxlength="70" value="${E(rename?current?.name||'':'')}"></label><button class="primary" type="submit">Save collection</button><button type="button">Cancel</button></form>`;
    dialog.querySelector('form').onsubmit=e=>{e.preventDefault();const name=dialog.querySelector('input').value.trim();if(!name)return;if(rename&&current)current.name=name;else{if(personal.collections.length>=40)return status('You have reached the 40-collection limit.',true);personal.collections.push({id:'personal-'+crypto.randomUUID(),name,ids:[]});}persist();navigation();render();dialog.close();};dialog.querySelector('button[type=button]').onclick=()=>dialog.close();dialog.onclose=()=>dialog.remove();document.body.append(dialog);dialog.showModal();
  }
  function manager(id){return openArchiveManager({...api,base,getManaged:api.getManaged,setManaged:api.setManaged,onPublished:()=>{publicKey='';refresh();render();}},id);}
  root.addEventListener('input',event=>{if(filterIds.includes(event.target.id)){mode='browse';render();}});
  root.addEventListener('change',event=>{
    const el=event.target;if(el.id==='compendium-grade')grade=el.value||index.get(selected)?.source?.system.stockGrade||'Regular';if(el.id==='archive-preview-grade'){grade=el.value;preview();return;}
    if(filterIds.includes(el.id)&&el.tagName==='INPUT')return;
    if(el.id==='archive-add-collection'&&el.value){const collection=personal.collections.find(c=>c.id===el.value);if(collection&&selected&&!collection.ids.includes(selected)){collection.ids.push(selected);persist();personalNavigation();status('Reference added to '+collection.name+'.');}return;}
    if(filterIds.includes(el.id)||['compendium-native','archive-sort'].includes(el.id)){mode='browse';render();}
  });
  root.addEventListener('error',event=>{if(event.target.hasAttribute?.('data-archive-image'))event.target.hidden=true;},true);
  root.addEventListener('click',async event=>{
    const b=event.target.closest('button');if(!b)return;
    try{
      if(b.dataset.shelf!=null){browse(b.dataset.shelf);return;}
      if(b.dataset.archiveGroup){browse(b.dataset.archiveGroup);return;}
      if(b.dataset.shortcut){browse(b.dataset.shortcut);return;}
      if(b.dataset.archivePanel){panel(b.dataset.archivePanel);return;}
      if(b.dataset.openEntry){const entry=index.get(b.dataset.openEntry);if(!entry)throw Error('This record is unavailable.');for(const id of filterIds)$(id).value='';personalFilter='';$('compendium-search').value=entry.source?.name||entry.name;if(choose(entry.id)){mode='browse';render();panel('preview');}return;}
      if(b.dataset.archiveView){personal.view=b.dataset.archiveView;persist();mode='browse';render();return;}
      if(b.dataset.favorite){toggleList('favorites',b.dataset.favorite);return;}
      if(b.dataset.bookmark){toggleList('bookmarks',b.dataset.bookmark);return;}
      if(b.dataset.wishlist){toggleList('wishlist',b.dataset.wishlist);return;}
      if(b.dataset.compare){const e=index.get(b.dataset.compare);addCompare(e,false,e.id===selected?grade:value('compendium-grade')||e.source?.system.stockGrade||'Regular');return;}
      if(b.dataset.removeCompare!=null){compare.splice(Number(b.dataset.removeCompare),1);comparisonTray();return;}
      if(b.dataset.personal){personalFilter=b.dataset.personal;mode='browse';for(const id of filterIds)$(id).value='';render();panel('browser');return;}
      if(b.dataset.clearFilter){$(b.dataset.clearFilter).value='';render();return;}
      if(b.id==='catalog-reset'||b.hasAttribute('data-reset-catalog')){reset();return;}
      if(b.id==='library-prev'||b.id==='market-more'){page+=b.id==='library-prev'?-1:1;render();root.querySelector('.archive-browser-heading').scrollIntoView({block:'nearest'});return;}
      if(b.id==='archive-manage'){manager();return;}
      const action=b.dataset.archiveAction,e=index.get(selected);
      if(action==='home'){reset();mode='home';selected='';const url=new URL(location.href);url.searchParams.delete('codex');history.replaceState(history.state,'',url);render();panel('browser');return;}
      if(action==='browse'){reset();return;}
      if(action==='clear-personal'){personalFilter='';render();return;}
      if(action==='collapse-navigation'||action==='collapse-preview'){const collapsed=workbench.classList.toggle(action);b.setAttribute('aria-expanded',String(!collapsed));b.setAttribute('aria-label',(collapsed?'Expand ':'Collapse ')+(action==='collapse-navigation'?'navigation':'preview'));return;}
      if(action==='copy-link'){await navigator.clipboard.writeText(location.href);status('Entry link copied.');return;}
      if(action==='collection-new'){collectionDialog();return;}
      if(action==='collection-rename'){collectionDialog(true);return;}
      if(action==='collection-remove'){const collection=personal.collections.find(c=>c.id===personalFilter);if(collection){collection.ids=collection.ids.filter(id=>id!==selected);persist();personalNavigation();render();}return;}
      if(action==='collection-delete'){personal.collections=personal.collections.filter(c=>c.id!==personalFilter);personalFilter='';persist();personalNavigation();render();return;}
      if(action==='compare-open'){showComparison();return;}
      if(action==='compare-clear'){compare=[];comparisonTray();return;}
      if(action==='compare-equipped'){
        if(!e||!api.character())throw Error('Select a character and an equipment record first.');addCompare(e);const c=api.character(),family=compareFamily(e);
        const installed=['program','ability'].includes(family)?(c.powers||[]).find(p=>p.type===family&&p.name!==e.source?.name):null;
        const equipped=installed?entries.find(r=>r.source?.name===installed.name&&r.source?.type===installed.type):family==='armor'?entries.find(r=>r.source?.name===c.loadout?.armor?.name):family==='weapon'?entries.find(r=>r.source?.name===c.weapons?.[0]?.name):null;
        if(!equipped)throw Error('No corresponding equipped catalogue item is recorded for this character.');addCompare(equipped,true,family==='armor'?c.loadout.armor.quality:family==='weapon'?c.weapons[0].quality:'Regular');if(compare.length>=2)showComparison();return;
      }
      if(action==='appearance-preview'){appearancePreview(e);return;}
      if(action==='edit-entry'){manager(e.id);return;}
      if(action==='enemy-pdf'){api.enemyDownload([e]);return;}
      if(['equip','learn','skill'].includes(action)){
        const c=api.character();if(!e||!c)throw Error('Select a character first.');const access=compatibility(e,c,{powerLimit:api.powerLimit(c)});if(access.state==='blocked')throw Error(access.reasons.join(' '));await api.apply(action,e,grade);render();status('Character action completed through the existing sheet rules.');return;
      }
      if(action==='shop')api.inspectShop(e);
      if(action==='shipyard')await api.inspectShip(e);
    }catch(error){status(error.message||'This archive action could not be completed.',true);}
  });
  refresh();render();const deepLink=new URL(location.href).searchParams.get('codex');if(deepLink){if(choose(deepLink,false)){for(const id of filterIds)$(id).value='';$('compendium-search').value=index.get(deepLink).name;mode='browse';render();}else status('This record is unavailable.');}
  return {render,inspect:(name,category)=>{const e=entries.find(r=>(r.source?.name===name||r.name===name)&&(!category||r.category===category));if(!e)return status('This record is unavailable.',true);const d=document.createElement('dialog');d.className='archive-reference-dialog';d.innerHTML='<header><h2>Archive reference</h2><button type="button">Close</button></header>'+entryDetails(e,api,e.source?.system.stockGrade);d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal();},entries:()=>entries,open:(name,category)=>{const e=entries.find(e=>(e.name===name||e.source?.name===name)&&(!category||e.category===category));if(!e)return status('This record is unavailable.',true);reset();$('compendium-search').value=e.source?.name||e.name;mode='browse';choose(e.id);render();panel('preview');},base};
}

/** Creator picker shares the index and detail templates, but writes only to the caller's draft. */
export function openArchivePicker({model,character,market,onChoose,illustration}){
  const entries=buildEntries(model.catalog.filter(item=>['weapon','armor','gear'].includes(item.type)&&!item.system.tags?.startsWith('Ship module,')&&item.system.stockGrade!=='Archeo-tech').map(source=>({name:source.name,source,category:'equipment',description:source.system.description,detail:source.system.department})));
  const dialog=document.createElement('dialog');dialog.className='archive-picker';dialog.id='archive-picker';let selected=entries[0],grade='Regular';
  dialog.innerHTML='<header><h2>Starting equipment archive</h2><button type="button" data-picker-close>Close</button></header><p>Choose issued starting equipment for this creator draft. No saved inventory changes until character creation.</p><label>Find equipment<input type="search" data-picker-search></label><div class="archive-picker-layout"><div data-picker-results></div><div data-picker-details></div></div><footer><label>Starting grade<select data-picker-grade></select></label><button type="button" class="primary" data-picker-confirm>Use in starting loadout</button></footer>';
  const details=()=>{dialog.querySelector('[data-picker-details]').innerHTML=entryDetails(selected,{market,character:()=>character},grade);dialog.querySelector('[data-picker-grade]').innerHTML=market.allowed(selected.source).map(q=>`<option ${q===grade?'selected':''}>${E(q)}</option>`).join('');const access=compatibility(selected,character);dialog.querySelector('[data-picker-confirm]').disabled=access.state==='blocked';};
  const list=()=>{const q=plain(dialog.querySelector('[data-picker-search]').value);dialog.querySelector('[data-picker-results]').innerHTML=entries.filter(e=>e.search.includes(q)).slice(0,48).map(e=>`<button type="button" data-pick-entry="${e.id}">${glyph(e)}<span>${E(e.name)}<small>${E(e.source.system.department)}</small></span></button>`).join('')||'<p>No matching equipment.</p>';};
  dialog.addEventListener('input',event=>{if(event.target.hasAttribute('data-picker-search'))list();});dialog.addEventListener('change',event=>{if(event.target.hasAttribute('data-picker-grade')){grade=event.target.value;details();}});
  dialog.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;if(b.hasAttribute('data-picker-close'))dialog.close();if(b.dataset.pickEntry){selected=entries.find(e=>e.id===b.dataset.pickEntry);grade=selected.source.system.stockGrade||'Regular';details();}if(b.hasAttribute('data-picker-confirm')){if(compatibility(selected,character).state==='blocked')return;onChoose(selected.source,grade);dialog.close();}});
  dialog.onclose=()=>dialog.remove();document.body.append(dialog);list();details();dialog.showModal();return dialog;
}
