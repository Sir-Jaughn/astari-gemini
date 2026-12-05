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

test('compendium weapons and carried gear can be placed, moved, saved and removed',async({page})=>{
  await create(page);
  await page.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key)!);const c=s.characters[0];c.skills.Melee=15;c.weapons=[];c.supplies=['Knife','Spare Hand Clamp'].map(name=>({name,quality:'Regular',qty:1,unit:0}));localStorage.setItem(key,JSON.stringify(s));},key);
  await page.reload();const before=await saved(page);
  await page.locator('[data-select-area="Left arm"]').click();await choose(page,'Knife');await page.locator('[data-body-action=ready]').click();
  await expect(page.locator('[data-select-area="Left arm"]')).toContainText('Knife');await expect(page.locator('[data-select-area="Right arm"]')).not.toContainText('Knife');
  await page.locator('[data-select-area="Right arm"]').click();await choose(page,'Knife');await page.getByRole('button',{name:'Move weapon here',exact:true}).click();
  expect((await saved(page)).weapons).toHaveLength(1);
  await page.locator('[data-select-area="Left leg"]').click();await choose(page,'Spare Hand Clamp');await page.locator('[data-body-action=place]').click();
  await expect(page.locator('[data-body-loadout]')).toContainText('Spare Hand Clamp');
  await expect(page.locator('[data-body-capacity]')).toContainText('0 / 2');
  await page.reload();await page.locator('[data-body-focus]').click();
  await expect(page.locator('[data-select-area="Left leg"]')).toContainText('Spare Hand Clamp');
  await expect(page.locator('[data-select-area="Right arm"]')).toContainText('Knife');
  await page.getByRole('button',{name:'Loadout',exact:true}).click();await expect(page.locator('.inv-assigned')).toContainText('Spare Hand Clamp');await expect(page.locator('.inv-assigned')).toContainText('Right arm');
  await page.locator('[data-body-item-open]').first().click();await expect(page.locator('[data-body-item-detail]')).toContainText('Knife');
  await page.locator('[data-select-area="Left leg"]').click();await choose(page,'Spare Hand Clamp');await page.locator('[data-unplace]').click();
  await expect(page.locator('[data-select-area="Left leg"]')).not.toContainText('Spare Hand Clamp');
  expect((await saved(page)).supplies).toEqual(before.supplies);expect((await saved(page)).scores).toEqual(before.scores);
  await page.locator('[data-select-area="Right arm"]').click();await page.locator('[data-unready]').click();expect((await saved(page)).weapons).toHaveLength(0);
});

test('static anatomy selection works; owned installations, shared slots and armor persist',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await create(page);
  await page.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key)!);const c=s.characters[0];c.skills.Notice=15;c.appearance.form='android';c.supplies=['Clamber hand','Vector ankle','Tactile reader','Tactical Vest'].map(name=>({name,quality:'Regular',qty:1,unit:0}));localStorage.setItem(key,JSON.stringify(s));},key);await page.reload();
  const body=page.locator('.body-equipment');await expect(body).toBeVisible();const before=await saved(page);
  const artwork=page.locator('[data-body-artwork]');await expect(artwork).toBeVisible();expect(await artwork.evaluate((img:HTMLImageElement)=>img.complete&&img.naturalWidth>0)).toBe(true);
  await expect(body.locator('canvas,[data-camera]')).toHaveCount(0);
  await page.getByRole('button',{name:'Select Head',exact:true}).click();await expect(page.locator('[data-area-title]')).toHaveText('Head');
  await page.locator('[data-select-area="Right arm"]').focus();await page.keyboard.press('Enter');await expect(page.locator('[data-area-title]')).toHaveText('Right arm');
  await page.locator('[data-select-area="Left arm"]').click();await choose(page,'Clamber hand');await page.locator('[data-body-action=install]').click();
  await expect(page.locator('[data-area-installed]')).toContainText('Clamber hand');await expect(page.locator('[data-body-capacity]')).toContainText('1 / 2');
  await expect(page.locator('[data-select-area="Left arm"]')).toContainText('Clamber hand');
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
  await expect(page.locator('.body-equipment')).toHaveAttribute('data-system','ai');await expect(page.locator('[data-body-artwork]')).toHaveAttribute('src','assets/images/equipment-ai-orb.svg');
  await expect(page.locator('[data-select-area]')).toHaveCount(6);await expect(page.locator('[data-select-area="Optical systems"] .equipment-component-art')).toHaveCSS('background-image',/equipment-ai-components\.svg/);
  await page.getByRole('button',{name:'Select Optical systems',exact:true}).click();await expect(page.locator('[data-area-title]')).toHaveText('Optical systems');await page.locator('[data-select-area="Cognitive core"]').click();
  for(const name of ['Vestige sentinel','Doorwatch process','Bluebell ward']){await choose(page,name);await page.locator('[data-body-action=install]').click();}
  await expect(page.locator('[data-body-capacity]')).toContainText('3 / 3');await choose(page,'Needle custodian');await expect(page.locator('[data-body-action=install]')).toBeDisabled();
  await page.locator('[data-uninstall="Doorwatch process"]').click();await choose(page,'Needle custodian');await page.locator('[data-body-action=install]').click();
  await page.locator('[data-select-area="Program slots"]').click();await choose(page,'Erase Route');await page.locator('[data-body-action=learn]').click();await expect(page.locator('[data-area-installed]')).toContainText('Erase Route');
  await page.locator('[data-forget="Erase Route"]').click();expect((await saved(page)).powers.some((p:any)=>p.name==='Erase Route')).toBe(false);
  await page.reload();await expect(page.locator('[data-body-capacity]')).toContainText('3 / 3');
  await page.locator('[data-body-focus]').click();await page.locator('[data-body-diagram]').screenshot({path:'test-results/ai-system-desktop.png'});
  await page.setViewportSize({width:390,height:900});await page.locator('[data-select-area="Operator link"]').click();await expect(page.locator('[data-area-title]')).toHaveText('Operator link');expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.locator('[data-body-diagram]').screenshot({path:'test-results/ai-system-mobile.png'});
});

test('panels fit available widths and the export dropdown stays fully visible above the sheet',async({page})=>{
  await create(page);for(const width of [1600,1280,1024,768,390]){
    await page.setViewportSize({width,height:900});await page.locator('.export-menu summary').click();
    const menu=page.locator('.export-menu-content');await expect(menu).toBeVisible();await expect.poll(async()=>{const box=await menu.boundingBox();return Boolean(box&&box.x>=0&&box.x+box.width<=width);}).toBe(true);
    expect(await menu.evaluate(el=>{const r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height-15));})).toBe(true);
    await page.keyboard.press('Escape');await expect(menu).toBeHidden();
    await page.locator('[data-body-focus]').click();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const body=await page.locator('.body-equipment').boundingBox(),panel=await page.locator('[data-area-title]').boundingBox();expect(panel!.x).toBeGreaterThanOrEqual(body!.x);expect(panel!.x+panel!.width).toBeLessThanOrEqual(body!.x+body!.width+1);
  }
  await page.screenshot({path:'test-results/body-equipment-mobile.png'});
});

test('equipment remains manageable when WebGL is unavailable',async({page})=>{
  const requests:string[]=[];page.on('request',r=>requests.push(r.url()));
  await page.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type:any,...args:any[]){if(String(type).startsWith('webgl'))return null;return (original as any).call(this,type,...args);};});
  await create(page);await expect(page.locator('[data-body-artwork]')).toBeVisible();await page.locator('[data-select-area=Head]').click();await expect(page.locator('[data-area-title]')).toHaveText('Head');await expect(page.locator('[data-show-catalogue]')).toBeEnabled();expect(requests.some(url=>url.includes('body-scene3d'))).toBe(false);
});

test('missing body artwork preserves region selection and equipment controls',async({page})=>{
  await page.route('**/equipment-anatomy.svg',route=>route.abort());await create(page);
  await expect(page.locator('.body-artwork-fallback')).toBeVisible();await expect(page.locator('[data-body-artwork]')).toBeHidden();
  await page.locator('[data-select-area=Spine]').click();await expect(page.locator('[data-area-title]')).toHaveText('Spine');await page.locator('[data-show-catalogue]').check();await expect(page.locator('[data-available-items]>button').first()).toBeVisible();
});
