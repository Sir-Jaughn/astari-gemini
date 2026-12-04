import {bodyAreas,systemAreas,installations,slotSummary,implantItem,softwareItem,itemAccess,areaItems} from './body-equipment-data.js';
import {escapeHTML as E,statRows} from './archive-data.js';
const views=new Map();
const regionArt=site=>/arm|Actuators/.test(site)?2:/leg/.test(site)?3:site==='Spine'?4:/core|Optical|Head/.test(site)?0:/Program|link/.test(site)?5:1;
const componentArt=index=>`<span class="equipment-component-art" data-component="${index}" aria-hidden="true"></span>`;
export function bodyEquipmentMarkup(c){return `<section class="body-equipment" data-character="${E(c.id)}" data-system="${c.role==='ai'?'ai':'operator'}" aria-label="${c.role==='ai'?'AI systems':'Body equipment'} interface"><p role="status">Loading equipment interface...</p></section>`;}
export function mountBodyEquipment(root,api){
  const initial=api.character(),view=views.get(initial.id)||{site:initial.role==='ai'?'Cognitive core':'Torso'};views.set(initial.id,view);
  let disposed=false,page=0,selected='',catalogue=false,status='',error=false;
  const areas=initial.role==='ai'?systemAreas:bodyAreas;
  if(!areas.includes(view.site))view.site=areas[0];
  const ai=initial.role==='ai';
  const points=ai?[[50,50],[50,18],[20,50],[80,50],[35,78],[65,78]]:[[50,9],[50,32],[75,38],[25,38],[62,74],[38,74],[50,48]];
  root.innerHTML=`<header class="body-system-heading"><div><small>ASTARI / ${initial.role==='ai'?'CORE ARCHITECTURE':'AUGMENTATION SYSTEMS'}</small><h3>${initial.role==='ai'?'AI system loadout':'Cybernetic loadout'}</h3></div><span data-body-capacity></span></header>
    <div class="body-system-grid"><div class="body-diagram" data-body-diagram>
      <div class="body-diagram-heading"><span>${ai?'HOLOGRAPHIC CORE / SUBSYSTEM MAP':'ANATOMICAL OVERVIEW'}</span><span>${ai?'LOGICAL ARCHITECTURE / AI':'FRONT / OPERATOR'}</span></div>
      <div class="body-figure"><img src="assets/images/${ai?'equipment-ai-orb':'equipment-anatomy'}.png" alt="${ai?'Luminous holographic AI orb with concentric light rings, radial circuits and a bright central core':'Translucent synthetic anatomy showing the rib cage, spine and mechanical limbs'}" draggable="false" data-body-artwork><p class="body-artwork-fallback" hidden>${ai?'Core':'Body'} illustration unavailable. Select a ${ai?'system':'region'} card to manage equipment.</p>${areas.map((a,i)=>`<button type="button" class="body-region-point" data-body-region="${E(a)}" style="left:${points[i][0]}%;top:${points[i][1]}%" aria-label="Select ${E(a)}" title="${E(a)}"><span></span></button>`).join('')}</div>
      <nav class="body-area-nav" aria-label="${initial.role==='ai'?'System areas':'Body regions'}">${areas.map((a,i)=>`<button type="button" data-select-area="${E(a)}" data-side="${i%2?'right':'left'}" style="--region-row:${Math.floor(i/2)+1}"></button>`).join('')}</nav>
      <p class="body-diagram-caption">${ai?'Select a subsystem to manage software, programs and host connections':'Select a region to inspect and manage its equipment'}</p>
    </div>
    <section class="body-area-panel" aria-label="Selected area equipment"><div class="body-installed-column"><header><small>${ai?'SELECTED SYSTEM':'SELECTED REGION'}</small><h4 data-area-title tabindex="-1"></h4></header><div data-area-installed></div><details class="body-sheet-stats"><summary>Sheet statistics & active effects</summary><div data-body-stats></div></details></div><div class="body-catalog-column"><div class="body-available-heading"><h4>${ai?'Compatible software & hardware':'Compatible equipment'}</h4><label><input type="checkbox" data-show-catalogue>Include unowned catalogue items</label><label>Find an item<input type="search" data-body-find placeholder="Name, effects or requirements"></label></div><div data-available-items></div><div class="body-item-pages"><button type="button" data-body-page="prev">Previous</button><span data-body-page-label></span><button type="button" data-body-page="next">Next</button></div><div data-body-item-detail></div><p class="body-action-status" data-body-status role="status" aria-live="polite"></p></div></section></div><p class="body-system-note">${ai?'Software upgrades share three slots across all systems.':'Implants share two slots across all regions.'} Region assignment records location; apply listed effects through the game rules. Component illustrations indicate equipment categories.</p>`;
  const artwork=root.querySelector('[data-body-artwork]');
  const artworkFailed=()=>{artwork.hidden=true;root.querySelector('.body-artwork-fallback').hidden=false;root.dataset.artwork='unavailable';};
  artwork.addEventListener('error',artworkFailed);
  if(artwork.complete&&!artwork.naturalWidth)artworkFailed();
  const $=s=>root.querySelector(s),current=()=>{const c=api.character();if(!c||c.id!==initial.id)throw Error('This character is no longer selected. Reopen its equipment interface.');return c;};
  function compatibleType(item){
    const ai=current().role==='ai';
    if(item.type==='program')return ai&&view.site==='Program slots';
    if(implantItem(item))return !ai;
    if(softwareItem(item))return ai;
    if(item.type==='armor')return !ai&&view.site==='Torso';
    if(item.type==='weapon')return view.site.endsWith('arm')||view.site==='Actuators';
    return false;
  }
  function list(){
    const c=current(),q=$('[data-body-find]').value.toLowerCase().trim(),stock=api.catalog.filter(compatibleType).filter(item=>!q||[item.name,item.system.description,item.system.requirement].join(' ').toLowerCase().includes(q));
    const rows=stock.flatMap(item=>{if(item.type==='program')return [{item,quality:'Regular',owned:(c.powers||[]).some(p=>p.name===item.name)}];const bag=[...new Map((c.supplies||[]).filter(r=>r.name===item.name&&r.qty>0).map(r=>[r.quality,r])).values()];return bag.length?bag.map(r=>({item,quality:r.quality,owned:true})):catalogue?[{item,quality:item.system.stockGrade||'Regular',owned:false}]:[];});
    const pages=Math.max(1,Math.ceil(rows.length/12));page=Math.max(0,Math.min(page,pages-1));
    $('[data-available-items]').innerHTML=rows.slice(page*12,page*12+12).map(({item,quality,owned})=>{const access=itemAccess(c,item,view.site,api.catalog);return `<button type="button" data-body-item="${api.catalog.indexOf(item)}" data-quality="${E(quality)}" aria-pressed="${selected===api.catalog.indexOf(item)+'|'+quality}"><strong>${E(item.name)}</strong><span>${E(item.type==='program'?'Program / Level '+item.system.level:quality)} · ${owned?'Owned':'Catalogue reference'}</span><small>${access.allowed?'Requirements checked':'Requirements not met'}</small></button>`;}).join('')||'<p class="body-empty">No matching owned equipment. Include catalogue items to inspect upgrades; browsing does not grant ownership.</p>';
    $('[data-body-page-label]').textContent=rows.length+' items / '+(page+1)+' of '+pages;$('[data-body-page=prev]').disabled=page===0;$('[data-body-page=next]').disabled=page>=pages-1;
  }
  function details(){
    const [index,quality]=selected.split('|'),item=api.catalog[Number(index)],c=current();if(!selected||!item){$('[data-body-item-detail]').innerHTML='';return;}
    const access=itemAccess(c,item,view.site,api.catalog),owned=(c.supplies||[]).some(r=>r.name===item.name&&r.quality===quality&&r.qty>0),known=(c.powers||[]).some(p=>p.name===item.name&&p.type===item.type),installed=installations(c,api.catalog).find(r=>r.name===item.name),isArmor=item.type==='armor',weapon=item.type==='weapon';
    let action='';
    if(item.type==='program')action=`<button type="button" data-body-action="${known?'forget':'learn'}" ${!known&&!access.allowed?'disabled':''}>${known?'Uninstall program':'Learn program'}</button>`;
    else if(!owned&&quality==='Archeo-tech')action='<p>Recovered or awarded equipment. This item is not sold in the shop.</p>';
    else if(!owned)action='<button type="button" data-body-action="shop">Find in equipment shop</button>';
    else if(isArmor)action=`<button type="button" data-body-action="equip" ${access.allowed?'':'disabled'}>Equip owned armor</button>`;
    else if(weapon)action=`<button type="button" data-body-action="ready" ${access.allowed?'':'disabled'}>Ready owned weapon</button>`;
    else action=`<button type="button" data-body-action="install" ${access.allowed?'':'disabled'}>${installed?'Move installation here':'Install owned item'}</button>`;
    const entry={category:item.type==='program'?'program':'equipment',source:item};
    $('[data-body-item-detail]').innerHTML=`<article class="body-item-detail"><h4>${E(item.name)}</h4><p>${E(item.system.description)}</p><dl>${statRows(entry,api.market,quality).map(([k,v])=>`<dt>${E(k)}</dt><dd>${E(v)}</dd>`).join('')}</dl>${access.reasons.length?'<p class="body-requirement-error">'+E(access.reasons.join(' '))+'</p>':''}${access.context.length?'<p>'+E(access.context.join(' '))+'</p>':''}${installed?'<p>Installed at '+E(installed.site)+'</p>':''}${action}</article>`;
  }
  function update(){
    if(disposed)return;const c=current(),slots=slotSummary(c,api.catalog),installed=areaItems(c,view.site,api.catalog);
    $('[data-body-capacity]').textContent=slots.label+': '+slots.used+' / '+slots.limit+' · '+Math.max(0,slots.limit-slots.used)+' available across '+(c.role==='ai'?'the core':'the body');
    $('[data-area-title]').textContent=view.site;
    for(const b of root.querySelectorAll('[data-select-area]')){
      const site=b.dataset.selectArea,items=areaItems(c,site,api.catalog).map(r=>r.name);
      if(site==='Torso'&&c.loadout?.armor)items.push(c.loadout.armor.name);
      if(site==='Program slots')items.push(...(c.powers||[]).filter(p=>p.type==='program').map(p=>p.name));
      if(site.endsWith('arm')||site==='Actuators')items.push(...(c.weapons||[]).map(w=>w.name));
      b.setAttribute('aria-pressed',String(site===view.site));
      const linked=site==='Operator link'&&Boolean(c.host),count=items.length?String(items.length):linked?'↗':'+';
      b.innerHTML=`<span class="body-region-label">${E(site)}<i aria-hidden="true"></i></span><span class="body-region-slots">${componentArt(ai?systemAreas.indexOf(site):regionArt(site))}<span class="body-region-count"><b>${count}</b><small>${linked?'LINKED':items.length?(ai?'LOADED':'EQUIPPED'):'EMPTY'}</small></span></span><span class="body-region-summary">${E(items.join(', ')||(site==='Operator link'?(c.host||'No host assigned'):ai?'No module assigned':'No equipment assigned'))}</span>`;
    }
    for(const point of root.querySelectorAll('[data-body-region]'))point.setAttribute('aria-pressed',String(point.dataset.bodyRegion===view.site));
    const rows=installed.map(r=>`<li><strong>${E(r.name)}</strong><small>${E(r.quality)} · ${E(r.site)}</small><button type="button" data-uninstall="${E(r.name)}">Remove installation</button></li>`);
    if(view.site==='Operator link')rows.push('<li><strong>Operator connection</strong><small>'+E(c.host||'No assigned host recorded')+' / '+E(c.mode)+'</small></li>');
    if(c.loadout?.armor)rows.push(`<li><strong>${E(c.loadout.armor.name)}</strong><small>Worn suit · ${E(c.loadout.armor.quality)} · Armor ${c.wornRating} · sheet-wide protection</small><button type="button" data-remove-armor>Unequip armor</button></li>`);
    if(view.site.endsWith('arm')||view.site==='Actuators')for(const w of c.weapons||[])rows.push(`<li><strong>${E(w.name)}</strong><small>Readied · ${E(w.damageDice)} ${E(w.damageType)} · handedness not recorded</small>${(c.supplies||[]).some(r=>r.name===w.name&&r.quality===w.quality)?`<button type="button" data-unready="${E(w.id)}">Unready weapon</button>`:'<small>Custom sheet weapon: manage in Loadout.</small>'}</li>`);
    if(view.site==='Program slots')for(const p of c.powers||[])rows.push(`<li><strong>${E(p.name)}</strong><small>${E(p.system.cost)} Bandwidth · ${E(p.system.timing)}</small><button type="button" data-forget="${E(p.name)}">Uninstall program</button></li>`);
    $('[data-area-installed]').innerHTML='<h5>Installed & applied</h5>'+(rows.length?'<ul class="body-installed">'+rows.join('')+'</ul>':'<p class="body-empty">No installed items in this region.</p>')+'<p class="body-slot-note">Shared capacity: '+slots.used+' / '+slots.limit+'. Regional slots are not separately limited by the game rules.</p>';
    const context=api.context(c);$('[data-body-stats]').innerHTML='<dl>'+Object.entries(c.resources).filter(([k])=>['vitality','integrity','focus','bandwidth','wounds','trace'].includes(k)).map(([k,v])=>'<dt>'+E(k)+'</dt><dd>'+E(v)+(context.max[k]!=null?' / '+context.max[k]:'')+'</dd>').join('')+'<dt>Effective Armor</dt><dd>'+context.armor+'</dd></dl><p>'+E(c.resources.wounds?c.resources.wounds+' Wounds (global; no injury site recorded)':'No tracked Wounds')+'</p>'+(c.activeStim?'<p>'+E(c.activeStim)+' / '+c.activeStimRounds+' turns</p>':'')+(c.temporaryHP?.value?'<p>'+c.temporaryHP.value+' temporary HP / '+c.temporaryHP.decay+' decay per own turn</p>':'');
    list();details();$('[data-body-status]').textContent=status;$('[data-body-status]').dataset.error=String(error);
  }
  function select(site,focus=false){if(!areas.includes(site))return;view.site=site;page=0;selected='';update();if(focus)$('[data-area-title]').focus({preventScroll:true});}
  root.addEventListener('input',e=>{if(e.target.hasAttribute('data-body-find')){page=0;list();}});
  root.addEventListener('change',e=>{if(e.target.hasAttribute('data-show-catalogue')){catalogue=e.target.checked;page=0;list();}});
  root.addEventListener('click',async e=>{
    const b=e.target.closest('button');if(!b)return;
    try{
      if(b.dataset.selectArea){select(b.dataset.selectArea);return;}
      if(b.dataset.bodyRegion){select(b.dataset.bodyRegion,true);return;}
      if(b.dataset.bodyPage){page+=b.dataset.bodyPage==='next'?1:-1;list();return;}
      if(b.dataset.bodyItem!=null){selected=b.dataset.bodyItem+'|'+b.dataset.quality;list();details();return;}
      let action=b.dataset.bodyAction,name=b.dataset.uninstall||b.dataset.forget||'',quality='',weaponId=b.dataset.unready;
      if(b.hasAttribute('data-remove-armor'))action='unarmor';else if(b.dataset.uninstall)action='uninstall';else if(b.dataset.unready)action='unready';else if(b.dataset.forget)action='forget';
      if(!action)return;const c=current();let item;if(selected){const [index,q]=selected.split('|');item=api.catalog[Number(index)];quality=q;}if(name)item=api.catalog.find(i=>i.name===name);if(!name)name=item?.name;
      await api.apply({action,character:c,item,quality,site:view.site,name,weaponId});status=action==='shop'?'Opened the equipment shop.':'Equipment record saved.';error=false;update();
    }catch(err){status=err.message||'Equipment action failed.';error=true;if(!disposed){$('[data-body-status]').textContent=status;$('[data-body-status]').dataset.error='true';}}
  });
  update();return {update,dispose(){disposed=true;}};
}
