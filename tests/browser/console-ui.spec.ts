import { completeCreator } from './creator-helper';
import { test, expect } from '@playwright/test';
import { mockCampaign } from './mock-campaign';
const key='astari-gemini-d100-sheets-v1';

test('50 HP treatment is discoverable and heals from inventory with a maximum cap',async({page})=>{
  await page.goto('/game.html#characters');await page.locator('#new-crew').click();await completeCreator(page);
  await page.evaluate(key=>{
    const state=JSON.parse(localStorage.getItem(key)!);const c=state.characters[0];
    c.resourceOverrides={...c.resourceOverrides,health:100,healthAt:c.resources.vitality};
    c.resources.vitality=10;c.supplies=[{name:'Regen-50 Trauma Injector',qty:2,quality:'Regular',unit:425}];
    localStorage.setItem(key,JSON.stringify(state));
  },key);await page.reload();
  const use=()=>page.locator('.role-inventory li[data-bag-key]').filter({has:page.getByText('Regen-50 Trauma Injector',{exact:true})}).getByRole('button',{name:'Use',exact:true}).click();
  await use();expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).characters[0].resources.vitality,key)).toBe(60);
  await use();expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).characters[0].resources.vitality,key)).toBe(100);
  await page.goto('/game.html#shop');await page.getByRole('button',{name:'+50 HP',exact:true}).click();
  await expect(page.locator('#store-items')).toContainText('Regen-50 Trauma Injector');
  await expect(page.locator('#store-items')).toContainText('Restore 50 HP');
  await page.screenshot({path:'test-results/console-shop.png',fullPage:true});
});

test('Nebula audio starts off, plays on request, pauses and retains volume preferences',async({page})=>{
  await page.goto('/game.html#dice');
  const audio=page.locator('audio');
  expect(await audio.evaluate((a:HTMLAudioElement)=>a.paused)).toBe(true);
  await page.getByLabel('Music settings').click();
  await page.getByRole('button',{name:'Turn music on',exact:true}).click();
  await expect(page.getByRole('button',{name:'Turn music off',exact:true})).toBeVisible();
  await expect.poll(()=>audio.evaluate((a:HTMLAudioElement)=>a.currentTime)).toBeGreaterThan(0);
  await page.getByLabel('Music volume').fill('0.2');
  expect(await audio.evaluate((a:HTMLAudioElement)=>a.volume)).toBe(.2);
  await page.getByLabel('Loop track').uncheck();expect(await audio.evaluate((a:HTMLAudioElement)=>a.loop)).toBe(false);
  await page.locator('.top-nav [data-view-link="shop"]').click();
  expect(await audio.evaluate((a:HTMLAudioElement)=>a.paused)).toBe(false);
  await page.getByLabel('Music settings').click();
  await page.getByRole('button',{name:'Turn music off',exact:true}).click();
  expect(await audio.evaluate((a:HTMLAudioElement)=>a.paused)).toBe(true);
  await page.reload();expect(await audio.evaluate((a:HTMLAudioElement)=>a.paused)).toBe(true);
  await page.getByLabel('Music settings').click();await expect(page.getByLabel('Music volume')).toHaveValue('0.2');
  await expect(page.getByLabel('Loop track')).not.toBeChecked();
  await page.keyboard.press('Escape');
  await expect(page.getByLabel('Music settings')).toBeFocused();
  await expect(page.getByRole('button',{name:'Turn music on',exact:true})).toBeHidden();
  await page.getByLabel('Music settings').click();
  await page.screenshot({path:'test-results/console-audio.png'});
});

test('portal owns one music player and remains usable on mobile',async({page})=>{
  await mockCampaign(page,true);await page.setViewportSize({width:390,height:844});await page.goto('/');
  await expect(page.locator('#game')).toBeVisible();
  await expect(page.locator('audio')).toHaveCount(1);
  await expect(page.frameLocator('#game').locator('audio')).toHaveCount(0);
  await page.getByLabel('Music settings').click();await expect(page.getByRole('button',{name:'Turn music on',exact:true})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.screenshot({path:'test-results/console-portal-mobile.png'});
});

test('catalogue descriptions cover every item without changing Galaxy styles',async({page})=>{
  await page.goto('/game.html#compendium');
  const entries=await page.evaluate(()=>(window as any).AstariGemini.catalog.map((item:any)=>({name:item.name,description:item.system.description})));
  expect(entries.length).toBeGreaterThan(900);
  expect(entries.every((item:any)=>item.description.trim().length>20)).toBe(true);
  await page.screenshot({path:'test-results/console-compendium.png'});
  await page.goto('/atlas/');
  await expect(page.locator('link[href*="console.css"]')).toHaveCount(0);
});
