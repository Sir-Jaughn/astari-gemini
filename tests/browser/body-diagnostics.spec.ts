import {test,expect} from '@playwright/test';
import {completeCreator} from './creator-helper';
const key='astari-gemini-d100-sheets-v1';
test.use({reducedMotion:'reduce'});

test('faceless anatomy inspects mapped regions, supports keyboard access and preserves mechanics',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/game.html#characters');await page.locator('#new-crew').click();await completeCreator(page,false);
  await page.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key)!);const c=s.characters[0];c.supplies=[{name:'Clamber hand',quality:'Regular',qty:1,unit:0},{name:'Scoutweave',quality:'Regular',qty:1,unit:0}];c.augmentationSites={'Clamber hand':'Left arm'};c.resources.wounds=1;c.loadout={armor:{name:'Scoutweave',quality:'Regular'}};c.wornRating=1;c.appearance={...c.appearance,skin:'#ff0000',hairColor:'#ffff00',hair:'Crest'};localStorage.setItem(key,JSON.stringify(s));},key);
  await page.reload();const before=await page.evaluate(key=>localStorage.getItem(key),key);
  const figure=page.locator('.command-dashboard .appearance-avatar');
  expect(await figure.innerHTML()).not.toContain('#ff0000');expect(await figure.innerHTML()).not.toContain('#ffff00');
  const left=figure.locator('[data-body-region="Left arm"]').first();await expect(left).toHaveAttribute('data-region-state','augmented');await left.focus();await left.press('Enter');
  const dialog=page.locator('.body-diagnostic-dialog');await expect(dialog).toContainText('Clamber hand / Left arm');await expect(dialog).toContainText('global; no injury location recorded');await expect(dialog).toContainText('Scoutweave');
  await dialog.getByRole('button',{name:'Close',exact:true}).click();await expect(left).toBeFocused();
  const implant=figure.locator('[data-overlay=augmentation]');await implant.click();await expect(dialog).toContainText('Clamber hand / Left arm');await dialog.getByRole('button',{name:'Close',exact:true}).click();await expect(implant).toBeFocused();
  const head=figure.locator('[data-body-region=Head]');await head.focus();await head.press('Enter');await expect(dialog.getByRole('heading',{name:'Head',exact:true})).toBeVisible();await expect(dialog).not.toContainText('Clamber hand / Left arm');
  await dialog.getByRole('button',{name:'Close',exact:true}).click();
  for(const region of ['Torso','Right arm','Left leg','Right leg','Spine','Augmentation slots']){await figure.locator(`[data-body-region="${region}"]`).first().focus();await figure.locator(`[data-body-region="${region}"]`).first().press('Space');await expect(dialog.getByRole('heading',{name:region,exact:true})).toBeVisible();await dialog.getByRole('button',{name:'Close',exact:true}).click();}
  expect(await page.evaluate(key=>localStorage.getItem(key),key)).toBe(before);
  await page.locator('.sheet-jumps [data-appearance-open]').click();await page.locator('[data-look-category=Face]').click();await expect(page.locator('[data-look=skin],[data-look=hair],[data-look=hairColor]')).toHaveCount(0);
  await page.locator('[data-look=face]').selectOption('Round');await page.locator('[data-look-action=cancel]').last().click();
  await page.setViewportSize({width:390,height:844});await figure.locator('[data-body-region=Head]').focus();await figure.locator('[data-body-region=Head]').press('Enter');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);await page.screenshot({path:'test-results/body-diagnostic-mobile.png'});
  expect(errors).toEqual([]);
});

test('AI cores and Overseer templates expose actual system diagnostics',async({page})=>{
  await page.goto('/game.html#characters');await page.locator('#new-ai').click();await completeCreator(page,false);
  await page.locator('.command-dashboard [data-body-region="Program slots"]').click();await expect(page.locator('.body-diagnostic-dialog')).toContainText('Deep Probe');await page.locator('[data-diagnostic-close]').click();
  await page.locator('#new-overseer').click();await completeCreator(page,false);await page.locator('.command-dashboard [data-body-region=Spine]').click();await expect(page.locator('.body-diagnostic-dialog')).toContainText('Spine');await page.locator('[data-diagnostic-close]').click();
  await page.screenshot({path:'test-results/body-diagnostic-overseer.png'});
});

test('ship holographic sections update when installed components take damage',async({page})=>{
  await page.goto('/game.html#shipyard');await expect(page.locator('#shipyard-mount')).toHaveAttribute('data-ready','yes');
  await page.locator('[data-ship=new]').click();const creator=page.locator('#ship-creator');
  await creator.locator('[data-field=name]').fill('Diagnostic vessel');await creator.locator('[data-field=name]').press('Tab');
  await creator.locator('[data-ship-panel=Components]').click();await creator.locator('[data-ship=fit]').click();
  await creator.locator('[data-review-ship]').click();await creator.locator('[data-create-ship]').click();
  await page.locator('.cmd-system').click();await page.locator('[data-ship=damage]').click();
  await page.locator('[data-ship-panel=Overview]').click();
  await expect(page.locator('.sd-section-marker[data-diagnostic-state=alert]')).toHaveCount(1);
  await expect(page.locator('.sd-section-marker[data-diagnostic-state=alert]')).toHaveAttribute('title',/75% condition/);
  const image=page.locator('.sd-figure>img');await expect(image).toHaveAttribute('src',/^data:image\/svg\+xml/);
  await page.screenshot({path:'test-results/body-diagnostic-ship.png'});
});
