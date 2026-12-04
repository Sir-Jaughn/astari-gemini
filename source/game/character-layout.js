/** Anchor the export popup to the viewport and retain keyboard/outside-click dismissal. */
export function initializeCharacterMenus(){
  if(document._astariCharacterMenus)return;document._astariCharacterMenus=true;
  const openMenus=()=>document.querySelectorAll('#characters-view .export-menu[open]');
  function position(menu){
    const panel=menu.querySelector('.export-menu-content'),summary=menu.querySelector('summary'),rect=summary.getBoundingClientRect();
    if(rect.bottom<60||rect.top>innerHeight){menu.open=false;return;}
    const width=Math.min(260,innerWidth-24),desired=Math.min(360,panel.scrollHeight||200),below=innerHeight-rect.bottom-12,above=rect.top-72;
    const upward=below<desired&&above>below,available=Math.max(1,upward?above:below),height=Math.min(desired,available);
    Object.assign(panel.style,{position:'fixed',width:width+'px',left:Math.max(12,Math.min(rect.right-width,innerWidth-width-12))+'px',right:'auto',top:(upward?rect.top-8-height:rect.bottom+8)+'px',maxHeight:available+'px'});
  }
  document.addEventListener('toggle',event=>{if(event.target.matches?.('#characters-view .export-menu[open]'))position(event.target);},true);
  document.addEventListener('click',event=>{for(const menu of openMenus())if(!menu.contains(event.target))menu.open=false;});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){for(const menu of openMenus()){menu.open=false;menu.querySelector('summary').focus();event.preventDefault();}}});
  window.addEventListener('resize',()=>openMenus().forEach(position));
  document.addEventListener('scroll',event=>{if(!event.target.closest?.('.export-menu-content'))openMenus().forEach(position);},true);
}
