import { test, expect } from '@playwright/test';
import { completeCreator } from './creator-helper';
import { mockCampaign } from './mock-campaign';
const key='astari-gemini-d100-sheets-v1';
test.use({reducedMotion:'reduce'});

test('Operator creator validates distribution, previews gear, and transfers a reviewed loadout',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width:1600,height:1100});await page.goto('/game.html#characters');
  await page.locator('#new-crew').click();
  await page.locator('[name=creatorName]').fill('Orion');
  await expect(page.locator('.creator-preview')).toContainText('Orion');
  expect(await page.evaluate(key=>localStorage.getItem(key),key)).toBeNull();
  await page.locator('[data-creator-step="1"]').click();
  await page.locator('[data-creator-score=Body]').fill('46');
  await page.locator('[data-creator-step="4"]').click();
  await expect(page.locator('[data-creator-commit]')).toBeDisabled();
  await expect(page.locator('.creator-validation')).toContainText('starting attribute values');
  await page.locator('[data-creator-step="1"]').click();await page.locator('[data-creator-reset]').click();
  await page.locator('[data-creator-step="3"]').click();
  await page.locator('[name=creatorItem]').selectOption({label:'Knife · Weapons'});
  await page.locator('[data-creator-add]').click();
  await page.locator('[name=creatorItem]').selectOption('Scoutweave');
  await page.locator('[name=creatorGrade]').selectOption('Military');
  await expect(page.locator('.creator-comparison')).toContainText('Armor comparison');
  await page.locator('[data-creator-add]').click();
  await completeCreator(page,false);
  await expect(page.locator('.command-dashboard')).toHaveAttribute('data-entity','operator');
  await expect(page.locator('.cmd-loadout')).toContainText('Scoutweave');
  await expect(page.locator('.cmd-loadout')).toContainText('Knife');
  const saved=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).characters[0],key);
  expect(saved.name).toBe('Orion');expect(saved.wornRating).toBe(3);expect(saved.weapons[0].name).toBe('Knife');expect(saved.powers).toHaveLength(2);
  await page.screenshot({path:'test-results/entity-operator.png',fullPage:true});
  await page.reload();await expect(page.locator('.cmd-loadout')).toContainText('Scoutweave');
  await page.locator('[data-command-tab=Loadout]').click();await expect(page.locator('#weapon-list')).toContainText('Knife');
  await page.locator('[data-command-tab=Overview]').click();
  await page.locator('.cmd-column [data-sheet-jump=Resources]').first().click();
  await page.locator('#track-vitality').fill('8');
  await expect(page.locator('.command-dashboard .cmd-resource').first()).toContainText('8');
  await page.locator('[data-command-unequip]').click();
  await expect(page.locator('.command-dashboard .cmd-resource').nth(2).locator('strong')).toHaveText('2');
  await page.locator('[data-command-tab=Loadout]').click();
  await page.locator('[data-command-unready]').click();await expect(page.locator('#weapon-list')).not.toContainText('Knife');
  const unequipped=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).characters[0],key);
  expect(unequipped.supplies).toHaveLength(2);expect(unequipped.weapons).toHaveLength(0);expect(unequipped.wornRating).toBe(0);
  expect(errors).toEqual([]);
});

test('AI and AI Overseer creators use their own schemas, host links and persistent tabs',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/game.html#characters');await page.locator('#new-ai').click();
  await page.locator('[name=creatorName]').fill('Lyra');await page.locator('[name=creatorHost]').fill('Remote relay');
  await completeCreator(page,false);
  await expect(page.locator('.command-dashboard')).toHaveAttribute('data-entity','ai');
  await expect(page.locator('.cmd-facts')).toContainText('Remote relay');
  await expect(page.locator('.cmd-resource').first()).toContainText('Integrity');
  await page.locator('[data-command-tab=Operations]').click();await expect(page.locator('[data-sheet-stop=Actions]')).toBeVisible();
  await page.screenshot({path:'test-results/entity-ai-operations.png'});
  await page.locator('#new-overseer').click();await page.locator('[name=creatorRole]').selectOption('ai');
  await page.locator('[name=creatorName]').fill('Command Lyra');await completeCreator(page,false);
  await expect(page.locator('.command-dashboard')).toHaveAttribute('data-entity','overseer');
  await expect(page.locator('.command-dashboard')).toContainText('Integrity');
  await expect(page.locator('.command-dashboard [data-fleet-station]')).toBeVisible();
  await page.screenshot({path:'test-results/entity-overseer.png',fullPage:true});
  await page.reload();await expect(page.locator('.command-dashboard')).toHaveAttribute('data-entity','overseer');
  const state=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!),key);expect(state.characters).toHaveLength(2);expect(state.characters[1].role).toBe('ai');expect(state.characters[1].duty).toBe('overseer');
  expect(errors).toEqual([]);
});

test('legacy records, equipment protection, augmentation mapping and live modifiers remain compatible',async({page})=>{
  await page.goto('/game.html#characters');await page.locator('#new-crew').click();await completeCreator(page,false);
  await page.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key)!);const c=s.characters[0];delete c.loadout;delete c.augmentationSites;c.supplies=[{name:'Scoutweave',quality:'Military',qty:1,unit:0},{name:'Clamber hand',quality:'Regular',qty:1,unit:0},{name:'Needle Stim',quality:'Regular',qty:1,unit:0}];localStorage.setItem(key,JSON.stringify(s));},key);await page.reload();
  await expect(page.locator('.command-dashboard')).toBeVisible();
  await page.locator('[data-select-area="Left arm"]').click();await page.locator('[data-body-find]').fill('Clamber hand');await page.locator('[data-available-items]>button').first().click();await page.locator('[data-body-action=install]').click();
  await expect(page.locator('[data-body-capacity]')).toContainText('1 / 2');
  await page.locator('[data-command-tab=Loadout]').click();
  await page.locator('[data-command-equip="0"]').click();
  await page.locator('[data-command-tab=Overview]').click();await expect(page.locator('.cmd-loadout')).toContainText('Armor 3');
  await page.locator('[data-command-tab=Loadout]').click();
  await page.locator('.role-inventory li').filter({has:page.getByText('Needle Stim',{exact:true})}).getByRole('button',{name:'Use',exact:true}).click();
  await page.locator('[data-command-tab=Overview]').click();
  await expect(page.locator('.command-dashboard .cmd-status')).toContainText('Needle Stim');
  await expect(page.locator('.cmd-score-list')).toContainText('55');
  await page.reload();await expect(page.locator('[data-body-capacity]')).toContainText('1 / 2');await expect(page.locator('.cmd-loadout')).toContainText('Armor 3');
});

test('creators cancel without writes and all workspaces fit mobile',async({page})=>{
  await page.setViewportSize({width:390,height:844});await page.goto('/game.html#characters');await page.locator('#new-ai').click();
  await expect(page.locator('.creator-preview')).toBeVisible();await page.screenshot({path:'test-results/entity-creator-mobile.png'});
  const box=(await page.locator('#character-creator').boundingBox())!;expect(box.x).toBeGreaterThanOrEqual(0);expect(box.width).toBeLessThanOrEqual(390);
  await page.keyboard.press('Escape');expect(await page.evaluate(key=>localStorage.getItem(key),key)).toBeNull();
  await page.locator('#new-crew').click();await completeCreator(page,false);
  for(const tab of ['Overview','Loadout','Operations','Skills','Progression','Identity','Notes','All']){
    await page.locator(`[data-command-tab="${tab}"]`).click();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
  }
  await page.locator('[data-command-tab=Overview]').click();await page.screenshot({path:'test-results/entity-operator-mobile.png',fullPage:true});
});

test('ship creator stages hull and fittings, validates review, saves and restores operational data',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/game.html#shipyard');await expect(page.locator('#shipyard-mount')).toHaveAttribute('data-ready','yes');
  const initialDesigns=await page.locator('[data-field=selectShip] option').count();
  await page.locator('[data-ship=new]').click();await page.locator('[data-cancel-ship]').click();
  await expect(page.locator('[data-field=selectShip] option')).toHaveCount(initialDesigns);
  await page.locator('[data-ship=new]').click();
  await page.locator('[data-review-ship]').click();await expect(page.locator('#ship-creator .creator-error')).toContainText('registered ship name');
  const creator=page.locator('#ship-creator');await creator.locator('[data-field=name]').fill('Wayfarer');await creator.locator('[data-field=name]').press('Tab');
  await creator.locator('[data-ship-panel=Commissioning]').click();await expect(creator.getByRole('heading',{name:'Commissioning quote'})).toBeVisible();
  await creator.locator('[data-ship-panel="Reserve & refit"]').click();await expect(creator.getByRole('heading',{name:'Hull reinforcement'})).toBeVisible();
  await creator.locator('[data-ship-panel=Components]').click();
  await creator.locator('[data-ship=fit]').click();await expect(creator.locator('.sd-fitting')).toHaveCount(1);
  await creator.locator('[data-review-ship]').click();await expect(creator.locator('.ship-creator-review')).toContainText('Wayfarer');
  await page.screenshot({path:'test-results/entity-ship-creator.png'});
  await creator.locator('[data-create-ship]').click();await expect(creator).toHaveCount(0);
  await expect(page.locator('.sd-caption')).toContainText('Wayfarer');
  await expect(page.locator('.cmd-ship-systems .cmd-system')).toHaveCount(1);
  await page.locator('.cmd-system').click();await expect(page.locator('.sd-fitting')).toHaveCount(1);
  await page.locator('[data-ship=damage]').click();await expect(page.locator('.sd-fitting')).toContainText('75% condition');
  await page.locator('[data-ship-panel=Overview]').click();await expect(page.locator('.cmd-system')).toContainText('75%');
  await page.reload();await expect(page.locator('.sd-caption')).toContainText('Wayfarer');await expect(page.locator('.cmd-system')).toContainText('75%');
  await page.screenshot({path:'test-results/entity-ship.png',fullPage:true});
  await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
  expect(errors).toEqual([]);
});

test('embedded reviewed characters continue through the campaign save bridge',async({page})=>{
  await mockCampaign(page);await page.goto('/');await expect(page.locator('#game')).toBeVisible();const game=page.frameLocator('#game');
  await game.locator('.top-nav [data-view-link=characters]').click();await game.locator('#new-overseer').click();await completeCreator(game,false);
  await expect(game.locator('.command-dashboard')).toHaveAttribute('data-entity','overseer');
  await expect(game.locator('#storage-status')).toContainText('cloud saving');
});
