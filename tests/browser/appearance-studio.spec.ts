import {test,expect,type Page} from '@playwright/test';
import {completeCreator} from './creator-helper';
import {mockCampaign} from './mock-campaign';
const key='astari-gemini-d100-sheets-v1';
test.use({reducedMotion:'reduce'});
const character=(page:Page)=>page.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key)!);return s.characters.find((c:any)=>c.id===s.selectedId);},key);
const mechanics=(c:any)=>({role:c.role,scores:c.scores,resources:c.resources,skills:c.skills,powers:c.powers,weapons:c.weapons,supplies:c.supplies,wornRating:c.wornRating,rank:c.rank,classId:c.classId});

test('creator transfers a reviewed appearance and sheet edits preserve mechanics and uploaded style',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:1600,height:1100});
  await page.goto('/game.html#characters');await page.locator('#new-overseer').click();await page.locator('[data-creator-appearance]').click();
  await expect(page.locator('[data-look-form]')).toHaveCount(10);
  await page.locator('[data-look-form=android]').click();
  await page.locator('[data-look-category=Energy]').click();await page.locator('[data-look=primary]').fill('#603b80');
  await page.locator('[data-look=emissive]').fill('#ff93df');await page.locator('[data-look=pattern]').selectOption('Circuit');
  await page.locator('[data-look-category=Face]').click();await page.locator('[data-look=face]').selectOption('Visor');
  await page.locator('[data-look=facialAugment]').selectOption('Optic');
  await page.locator('[data-look-action=apply]').click();
  await expect(page.locator('.creator-preview .appearance-avatar')).toHaveAttribute('data-form','android');
  expect(await page.evaluate(key=>localStorage.getItem(key),key)).toBeNull();
  await completeCreator(page,false);const before=await character(page);
  expect(before.appearance.form).toBe('android');expect(before.appearance.primary).toBe('#603b80');
  await expect(page.locator('.command-dashboard .appearance-avatar')).toHaveAttribute('data-form','android');
  await expect(page.locator('.roster-form .appearance-avatar')).toHaveAttribute('data-form','android');
  await page.locator('.sheet-jumps [data-appearance-open]').click();
  await page.locator('[data-look-form=biomechanical]').click();
  await page.locator('[data-look-category=Structure]').click();await page.locator('[data-look=height]').fill('1.2');
  await page.locator('[data-look=limbs]').selectOption('Right arm');
  await page.locator('[data-look-action=apply]').click();
  expect(mechanics(await character(page))).toEqual(mechanics(before));
  await expect(page.locator('.sheet-jumps [data-appearance-open]')).toBeFocused();
  await page.reload();await expect(page.locator('.command-dashboard .appearance-avatar')).toHaveAttribute('data-form','biomechanical');
  expect((await character(page)).appearance.height).toBe(1.2);
  await page.screenshot({path:'test-results/appearance-sheet-body.png',fullPage:true});expect(errors).toEqual([]);
});

test('all body and AI forms render distinct live geometry and camera controls work',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/game.html#characters');await page.locator('#new-overseer').click();await page.locator('[data-creator-appearance]').click();
  for(const family of ['body','ai']){
    await page.locator('[data-look-family]').selectOption(family);await expect(page.locator('[data-look-form]')).toHaveCount(10);
    const forms=await page.locator('[data-look-form]').evaluateAll(nodes=>nodes.map(node=>(node as HTMLElement).dataset.lookForm!));
    for(const form of forms){await page.locator(`[data-look-form="${form}"]`).click();await expect(page.locator('.look-preview-art svg')).toHaveAttribute('data-form',form);await expect(page.locator('.look-preview-art path').first()).toBeAttached();}
    await page.screenshot({path:`test-results/appearance-studio-${family}.png`});
  }
  await page.locator('[data-look-form=core]').click();await page.locator('[data-look-action=rotate-right]').click();await expect(page.locator('.look-view-label')).toContainText('15°');
  await page.locator('[data-look-action=zoom-in]').click();await expect(page.locator('.look-view-label')).toContainText('110%');
  await page.locator('[data-look-action=camera-reset]').click();await expect(page.locator('.look-view-label')).toContainText('100%');
  await page.locator('[data-look-family]').selectOption('body');await page.locator('[data-look-action=rotate-right]').click();await expect(page.locator('.look-preview-art svg')).toHaveAttribute('data-view','profile');
  await page.locator('[data-look-action=rotate-right]').click();await expect(page.locator('.look-preview-art svg')).toHaveAttribute('data-view','back');
  await page.locator('[data-look-category=Effects]').click();await page.locator('[data-look=idle]').selectOption('Orbit');
  expect(await page.locator('.look-preview-art .av-subject').evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
  await page.locator('[data-look-action=cancel]').last().click();await expect(page.locator('#character-creator')).toBeVisible();expect(errors).toEqual([]);
});

test('per-character presets save, load, duplicate, rename, delete and cancel transactionally',async({page})=>{
  await page.goto('/game.html#characters');await page.locator('#new-overseer').click();await completeCreator(page,false);const before=await character(page);
  await page.locator('.sheet-jumps [data-appearance-open]').click();await page.locator('[data-look-form=heavy]').click();await page.locator('[data-look-category=Presets]').click();
  await page.locator('[data-preset-name]').fill('Dockside');await page.locator('[data-look-action=preset-save]').click();
  await page.locator('[data-look-action=preset-duplicate]').click();await expect(page.locator('[data-load-preset]')).toHaveCount(2);
  await page.locator('[data-preset-name]').fill('Expedition');await page.locator('[data-look-action=preset-rename]').click();
  await page.locator('[data-look-action=save]').click();await expect(page.locator('.look-status')).toHaveText('Appearance and presets saved.');
  expect((await character(page)).appearancePresets.map((p:any)=>p.name)).toEqual(['Dockside','Expedition']);
  await page.locator('[data-look-action=cancel]').last().click();await page.reload();
  await page.locator('.sheet-jumps [data-appearance-open]').click();await page.locator('[data-look-category=Presets]').click();
  await page.locator('[data-load-preset]').first().click();await expect(page.locator('.look-preview-art svg')).toHaveAttribute('data-form','heavy');
  await page.locator('[data-look-action=preset-delete]').click();await expect(page.locator('[data-load-preset]')).toHaveCount(1);
  await page.locator('[data-look-action=cancel]').last().click();expect((await character(page)).appearancePresets).toHaveLength(2);
  await page.locator('.sheet-jumps [data-appearance-open]').click();await page.locator('[data-look-category=Presets]').click();await page.locator('[data-load-preset]').last().click();await page.locator('[data-look-action=preset-delete]').click();await page.locator('[data-look-action=apply]').click();
  expect((await character(page)).appearancePresets).toHaveLength(1);expect(mechanics(await character(page))).toEqual(mechanics(before));
  await page.locator('#new-overseer').click();await completeCreator(page,false);expect((await character(page)).appearancePresets).toHaveLength(0);
});

test('equipment and mapped limb visuals can be hidden without changing protection or inventory',async({page})=>{
  await page.goto('/game.html#characters');await page.locator('#new-overseer').click();await completeCreator(page,false);
  await page.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key)!);const c=s.characters[0];c.supplies=[{name:'Scoutweave',quality:'Regular',qty:1,unit:0},{name:'Clamber hand',quality:'Regular',qty:1,unit:0}];c.loadout={armor:{name:'Scoutweave',quality:'Regular'}};c.wornRating=1;c.augmentationSites={'Clamber hand':'Left arm'};localStorage.setItem(key,JSON.stringify(s));},key);await page.reload();const before=await character(page);
  await expect(page.locator('.command-dashboard [data-overlay=armor]')).toHaveCount(1);await expect(page.locator('.command-dashboard [data-overlay=augmentation]')).toHaveCount(1);
  await page.locator('.sheet-jumps [data-appearance-open]').click();await page.locator('[data-look-category=Outfit]').click();
  await page.locator('[data-look=showEquipment]').uncheck();await page.locator('[data-look=showAugmentations]').uncheck();
  await expect(page.locator('.look-preview-art [data-overlay=armor]')).toHaveCount(0);await expect(page.locator('.look-preview-art [data-overlay=augmentation]')).toHaveCount(0);
  await page.locator('[data-look-action=apply]').click();expect(mechanics(await character(page))).toEqual(mechanics(before));await page.reload();await expect(page.locator('.command-dashboard [data-overlay=armor]')).toHaveCount(0);
});

test('legacy profiles, Overseer appearances, mobile studio and the campaign bridge remain usable',async({page})=>{
  await page.setViewportSize({width:390,height:844});await mockCampaign(page);await page.goto('/');const game=page.frameLocator('#game');await expect(page.locator('#game')).toBeVisible();
  await game.locator('#app-nav-toggle').click();await game.locator('.top-nav [data-view-link=characters]').click();await game.locator('#new-overseer').click();await completeCreator(game,false);
  await game.locator('.sheet-jumps [data-appearance-open]').click();
  const studio=game.locator('#appearance-studio');await expect(studio).toBeVisible();
  expect((await studio.boundingBox())!.width).toBeLessThanOrEqual(390);
  await game.locator('[data-look-form=exoskeletal]').click();await game.locator('[data-look-action=randomize]').click();await game.locator('[data-look-action=reset]').click();
  await expect(game.locator('.look-preview-art svg')).toHaveAttribute('data-form','human');
  await game.locator('[data-look-family]').selectOption('ai');await game.locator('[data-look-form=celestial]').click();
  await page.screenshot({path:'test-results/appearance-studio-mobile.png'});
  expect(await game.locator('html').evaluate(el=>el.scrollWidth)).toBe(390);
  await game.locator('[data-look-action=apply]').click();await expect(game.locator('.command-dashboard .appearance-avatar')).toHaveAttribute('data-form','celestial');await expect(game.locator('#storage-status')).toContainText('cloud saving');
  await expect.poll(()=>page.evaluate(()=>(window as any).testCloudWrites.at(-1)?.payload?.characters[0]?.appearance?.form)).toBe('celestial');
});

test('short desktop windows keep the studio bounded and its save controls reachable',async({page})=>{
  await page.setViewportSize({width:1440,height:600});await page.goto('/game.html#characters');await page.locator('#new-overseer').click();await page.locator('[data-creator-appearance]').click();
  const studio=page.locator('#appearance-studio');const box=(await studio.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);expect(box.y).toBeGreaterThanOrEqual(0);expect(box.height).toBeLessThanOrEqual(568);
  await page.locator('[data-look=height]').fill('1.3');await page.locator('[data-look=headSize]').fill('1.3');
  await page.locator('[data-look-action=apply]').click();await expect(studio).toHaveCount(0);
  await expect(page.locator('.creator-preview .appearance-avatar')).toBeVisible();
});
