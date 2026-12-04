import {test,expect,type Page} from '@playwright/test';
import {completeCreator} from './creator-helper';
const key='astari-gemini-d100-sheets-v1';
const saved=(page:Page)=>page.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key)!);return s.characters.find((c:any)=>c.id===s.selectedId);},key);
async function create(page:Page,role='crew'){
  await page.goto('/game.html#characters');await page.locator(role==='ai'?'#new-ai':'#new-crew').click();
  await expect(page.locator('[data-creator-appearance],[name=creatorForm]')).toHaveCount(0);await completeCreator(page,false);
  await expect(page.locator('[data-appearance-open]')).toHaveCount(0);
}
async function choose(page:Page,name:string){await page.locator('[data-body-find]').fill(name);await page.locator('[data-available-items]>button').filter({has:page.getByText(name,{exact:true})}).click();}

test('real 3D selection and camera work; owned installations, shared slots and armor persist',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await create(page);
  await page.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key)!);const c=s.characters[0];c.skills.Notice=15;c.appearance.form='android';c.supplies=['Clamber hand','Vector ankle','Tactile reader','Tactical Vest'].map(name=>({name,quality:'Regular',qty:1,unit:0}));localStorage.setItem(key,JSON.stringify(s));},key);await page.reload();
  const body=page.locator('.body-system3d');await expect(body).toHaveAttribute('data-scene','ready');const before=await saved(page);
  const canvas=page.locator('[data-body-canvas] canvas');const box=(await canvas.boundingBox())!;
  await canvas.click({position:{x:box.width*.5,y:box.height*.15}});await expect(page.locator('[data-area-title]')).toHaveText('Head');
  const azimuth=Number(await page.locator('[data-body-canvas]').getAttribute('data-azimuth'));
  await page.locator('[data-camera=right]').click();expect(Number(await page.locator('[data-body-canvas]').getAttribute('data-azimuth'))).not.toBe(azimuth);
  await canvas.focus();await canvas.press('ArrowLeft');await page.locator('[data-camera=reset]').click();
  await page.locator('[data-select-area="Left arm"]').click();await choose(page,'Clamber hand');await page.locator('[data-body-action=install]').click();
  await expect(page.locator('[data-area-installed]')).toContainText('Clamber hand');await expect(page.locator('[data-body-capacity]')).toContainText('1 / 2');
  await page.locator('[data-select-area="Left leg"]').click();await choose(page,'Vector ankle');await page.locator('[data-body-action=install]').click();
  await page.locator('[data-select-area=Head]').click();await choose(page,'Tactile reader');await expect(page.locator('[data-body-action=install]')).toBeDisabled();
  await expect(page.locator('.body-item-detail')).toContainText('slots are occupied');
  await page.locator('[data-select-area="Left leg"]').click();await page.locator('[data-uninstall="Vector ankle"]').click();
  await page.locator('[data-select-area=Head]').click();await choose(page,'Tactile reader');await page.locator('[data-body-action=install]').click();
  await page.locator('[data-select-area=Torso]').click();await choose(page,'Tactical Vest');await page.locator('[data-body-action=equip]').click();
  await expect(page.locator('[data-area-installed]')).toContainText('Tactical Vest');
  const after=await saved(page);expect(after.loadout.installations).toHaveLength(2);expect(after.loadout.armor.name).toBe('Tactical Vest');expect(after.supplies).toEqual(before.supplies);expect(after.scores).toEqual(before.scores);expect(after.appearance).toEqual(before.appearance);
  await page.reload();await expect(page.locator('[data-body-capacity]')).toContainText('2 / 2');await page.locator('[data-remove-armor]').click();expect((await saved(page)).loadout.armor).toBeNull();expect((await saved(page)).supplies).toEqual(before.supplies);
  await page.locator('[data-body-focus]').click();await page.screenshot({path:'test-results/body-equipment-desktop.png'});expect(errors).toEqual([]);
});

test('AI software uses three shared slots and programs retain class rules',async({page})=>{
  await create(page,'ai');await page.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key)!);const c=s.characters[0];c.skills.Firewall=15;c.supplies=['Vestige sentinel','Doorwatch process','Bluebell ward','Needle custodian'].map(name=>({name,quality:'Regular',qty:1,unit:0}));localStorage.setItem(key,JSON.stringify(s));},key);await page.reload();
  for(const name of ['Vestige sentinel','Doorwatch process','Bluebell ward']){await choose(page,name);await page.locator('[data-body-action=install]').click();}
  await expect(page.locator('[data-body-capacity]')).toContainText('3 / 3');await choose(page,'Needle custodian');await expect(page.locator('[data-body-action=install]')).toBeDisabled();
  await page.locator('[data-uninstall="Doorwatch process"]').click();await choose(page,'Needle custodian');await page.locator('[data-body-action=install]').click();
  await page.locator('[data-select-area="Program slots"]').click();await choose(page,'Erase Route');await page.locator('[data-body-action=learn]').click();await expect(page.locator('[data-area-installed]')).toContainText('Erase Route');
  await page.locator('[data-forget="Erase Route"]').click();expect((await saved(page)).powers.some((p:any)=>p.name==='Erase Route')).toBe(false);
  await page.reload();await expect(page.locator('[data-body-capacity]')).toContainText('3 / 3');
});

test('panels fit available widths and the export dropdown stays fully visible above the sheet',async({page})=>{
  await create(page);for(const width of [1600,1280,1024,768,390]){
    await page.setViewportSize({width,height:900});await page.locator('.export-menu summary').click();
    const menu=page.locator('.export-menu-content');await expect(menu).toBeVisible();const box=(await menu.boundingBox())!;expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(width);
    expect(await menu.evaluate(el=>{const r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height-15));})).toBe(true);
    await page.keyboard.press('Escape');await expect(menu).toBeHidden();
    await page.locator('[data-body-focus]').click();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const body=await page.locator('.body-system3d').boundingBox(),panel=await page.locator('[data-area-title]').boundingBox();expect(panel!.x).toBeGreaterThanOrEqual(body!.x);expect(panel!.x+panel!.width).toBeLessThanOrEqual(body!.x+body!.width+1);
  }
  await page.screenshot({path:'test-results/body-equipment-mobile.png'});
});

test('equipment remains manageable when WebGL is unavailable',async({page})=>{
  await page.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type:any,...args:any[]){if(String(type).startsWith('webgl'))return null;return (original as any).call(this,type,...args);};});
  await create(page);await expect(page.locator('.body-system3d')).toHaveAttribute('data-scene','fallback');await expect(page.locator('[data-camera=right]')).toBeDisabled();await page.locator('[data-select-area=Head]').click();await expect(page.locator('[data-area-title]')).toHaveText('Head');await expect(page.locator('[data-show-catalogue]')).toBeEnabled();
});
