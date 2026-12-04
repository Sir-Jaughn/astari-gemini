import { completeCreator } from './creator-helper';
import {test,expect} from '@playwright/test';
const key='astari-gemini-d100-sheets-v1';

test('shop treatments list positive healing and apply it from inventory',async({page})=>{
  await page.goto('/game.html#characters');await page.locator('#new-crew').click();await completeCreator(page);
  await page.evaluate(key=>{
    const state=JSON.parse(localStorage.getItem(key)!);const c=state.characters[0];
    c.resources.vitality=1;
    c.supplies=['Triage cuff','Field splint','Shock blanket'].map(name=>({name,qty:1,quality:'Regular',unit:1}));
    localStorage.setItem(key,JSON.stringify(state));
  },key);await page.reload();
  let hp=1;
  for(const [name,amount] of [['Triage cuff',2],['Field splint',3],['Shock blanket',4]] as const){
    await page.locator('.role-inventory li[data-bag-key]').filter({has:page.getByText(name,{exact:true})}).getByRole('button',{name:'Use',exact:true}).click();
    hp+=amount;
    const c=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).characters[0],key);
    expect(c.resources.vitality).toBe(hp);
    expect(c.supplies.find((item:any)=>item.name===name)?.qty||0).toBe(0);
  }
  await page.goto('/game.html#shop');
  for(const [name,amount] of [['Triage cuff',2],['Field splint',3],['Shock blanket',4]] as const){
    await page.locator('#store-search').fill(name);
    await expect(page.locator('#store-items')).toContainText('Restore '+amount+' HP');
    await expect(page.locator('#store-items')).not.toContainText('0 HP');
  }
  // Ship modules are excluded from the personal equipment shop.
  expect(await page.evaluate(()=> (window as any).AstariGemini.catalog.find((item:any)=>item.name==='Trauma berth').system.recoveryText)).toBe('3 HP on a successful check; record it on the patient’s sheet.');
});

test('portable 30/100 heals and temporary protection persist, absorb damage, and decay on own turns',async({page})=>{
  await page.goto('/game.html#characters');await page.locator('#new-crew').click();await completeCreator(page);
  await page.evaluate(key=>{
    const state=JSON.parse(localStorage.getItem(key)!);const c=state.characters[0];
    c.resourceOverrides={...c.resourceOverrides,health:150,healthAt:c.resources.vitality};c.resources.vitality=10;
    c.supplies=[['Trauma-30 Auto-injector',1],['Phoenix-100 Nanite Injector',2],['Aegis-30 Buffer Cell',2],['Bastion-100 Buffer Cell',1]].map(([name,qty])=>({name,qty,quality:'Regular',unit:1}));
    localStorage.setItem(key,JSON.stringify(state));
  },key);await page.reload();
  const saved=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).characters[0],key);
  const use=async(name:string)=>page.locator('.role-inventory li[data-bag-key]').filter({has:page.getByText(name,{exact:true})}).getByRole('button',{name:'Use',exact:true}).click();
  await use('Trauma-30 Auto-injector');expect((await saved()).resources.vitality).toBe(40);
  await use('Phoenix-100 Nanite Injector');expect((await saved()).resources.vitality).toBe(140);
  await use('Phoenix-100 Nanite Injector');expect((await saved()).resources.vitality).toBe(150);
  await use('Aegis-30 Buffer Cell');expect((await saved()).temporaryHP.value).toBe(30);
  await use('Aegis-30 Buffer Cell');expect((await saved()).supplies.find((item:any)=>item.name==='Aegis-30 Buffer Cell').qty).toBe(1);
  await page.locator('.damage-console summary').click();
  await page.getByLabel('Incoming damage').fill('20');await page.locator('[data-ag="apply-damage"]').click();
  expect((await saved()).temporaryHP.value).toBe(10);expect((await saved()).resources.vitality).toBe(150);
  await page.locator('.damage-console summary').click();
  await page.getByLabel('Incoming damage').fill('15');await page.locator('[data-ag="apply-damage"]').click();
  expect((await saved()).temporaryHP.value).toBe(0);expect((await saved()).resources.vitality).toBe(145);
  await use('Bastion-100 Buffer Cell');
  await page.locator('.damage-console summary').click();await page.locator('[data-ag="buffer-tick"]').click();
  expect((await saved()).temporaryHP.value).toBe(80);
  await page.reload();expect((await saved()).temporaryHP.value).toBe(80);
  await page.evaluate(key=>{
    const state=JSON.parse(localStorage.getItem(key)!);const c=state.characters[0];
    state.mission={combat:true,round:1,turn:0,roster:[c.id],scores:{[c.id]:70},marks:{},hosts:{},log:[]};
    localStorage.setItem(key,JSON.stringify(state));
  },key);
  await page.reload();await page.goto('/game.html#mission');await page.locator('[data-mission="next"]').click();
  expect((await saved()).temporaryHP.value).toBe(60);
  page.once('dialog',dialog=>dialog.accept());await page.locator('[data-mission="end"]').click();
  expect((await saved()).temporaryHP.value).toBe(0);
});

test('Operator, AI and Overseer sheets have distinct readable status consoles',async({page})=>{
  const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/game.html#characters');await page.locator('#new-crew').click();await completeCreator(page);
  await expect(page.locator('.sheet-cockpit')).toContainText('Field status');
  await page.screenshot({path:'test-results/operator-sheet-overhaul.png'});
  await page.locator('#new-ai').click();await completeCreator(page);await expect(page.locator('.sheet-cockpit')).toContainText('Core status');
  await expect(page.locator('.cockpit-metrics')).toContainText('Bandwidth');
  await page.screenshot({path:'test-results/ai-sheet-overhaul.png'});
  await page.locator('#new-overseer').click();await completeCreator(page);
  await expect(page.locator('.sheet-cockpit')).toContainText('Command station');
  await page.screenshot({path:'test-results/overseer-sheet-overhaul.png'});
  await page.setViewportSize({width:390,height:844});
  await page.locator('.sheet-cockpit').scrollIntoViewIfNeeded();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
  expect(errors).toEqual([]);
});

test('compendium has styled archive cards, working shortcuts and portable medicine stats',async({page})=>{
  await page.goto('/game.html#compendium');
  await page.locator('.archive-shortcuts').getByRole('button',{name:'Field medicine'}).click();
  await expect(page.locator('#archive-active')).toHaveText('Medical equipment');
  await page.locator('#compendium-search').fill('Phoenix-100');
  const card=page.locator('#compendium-entries article');
  await expect(card).toHaveCount(1);await expect(card.locator('.codex-quickstats')).toContainText('+100 HP');
  await expect(card).toHaveAttribute('data-department','Medical');
  await page.screenshot({path:'test-results/compendium-codex-overhaul.png'});
  await page.setViewportSize({width:390,height:844});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
});
