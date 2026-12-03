import { test, expect } from '@playwright/test';

test('campaign search finds a new treatment and opens its exact catalogue record',async({page})=>{
  await page.goto('/game.html#dice');
  await page.keyboard.press('Control+k');
  await expect(page.locator('#search-dialog')).toBeVisible();
  await page.locator('#search-query').fill('Regen-50');
  await page.locator('.search-result').filter({has:page.getByText('Regen-50 Trauma Injector',{exact:true})}).click();
  await expect(page.locator('#search-dialog')).toBeHidden();
  await expect(page.locator('#compendium-view')).toBeVisible();
  await expect(page.locator('#compendium-search')).toHaveValue('Regen-50 Trauma Injector');
  await expect(page.locator('#compendium-entries article')).toHaveCount(1);
  await expect(page.locator('#compendium-entries')).toContainText('Restore 50 HP');
  await page.getByLabel('Search campaign',{exact:true}).click();
  await page.locator('#search-query').fill('Driving Strike');
  await page.locator('.search-result').filter({has:page.getByText('Driving Strike',{exact:true})}).click();
  await expect(page.locator('#compendium-entries article')).toHaveCount(1);
  await expect(page.locator('#compendium-entries')).toContainText('Driving Strike');
});

test('shop sorting uses displayed prices and empty filters can be cleared',async({page})=>{
  await page.goto('/game.html#shop');
  await page.locator('#store-sort').selectOption('price-desc');
  const prices=()=>page.locator('[data-shop-name]').evaluateAll(buttons=>buttons.map(button=>Number(button.textContent!.match(/([\d]+) Cr/)![1])));
  let values=await prices();expect(values).toEqual([...values].sort((a,b)=>b-a));
  await page.locator('#store-sort').selectOption('price-asc');
  values=await prices();expect(values).toEqual([...values].sort((a,b)=>a-b));
  await expect(page.locator('#store-count')).toContainText('Showing 1–24');
  await expect(page.locator('#app-boot')).toHaveCount(0);
  await page.screenshot({path:'test-results/improved-shop-desktop.png'});
  await page.locator('#store-more').click();await expect(page.locator('#store-count')).toContainText('Showing 25–48');
  await page.locator('#store-search').fill('zzzznoequipment');
  await expect(page.locator('#store-items')).toContainText('No matching equipment');
  await page.locator('#store-items').getByRole('button',{name:'Clear filters',exact:true}).click();
  await expect(page.locator('#store-search')).toHaveValue('');
  await expect(page.locator('#store-items article')).toHaveCount(24);
  await expect(page.locator('#store-count')).toContainText('Showing 1–24');
  await page.goto('/game.html#compendium');await page.locator('#compendium-search').fill('zzzznorecord');
  await page.locator('#compendium-entries').getByRole('button',{name:'Clear filters',exact:true}).click();
  await expect(page.locator('#compendium-search')).toHaveValue('');
  expect(await page.locator('#compendium-entries article').count()).toBeGreaterThan(0);
  await page.setViewportSize({width:390,height:844});await page.goto('/game.html#shop');
  await expect(page.locator('#shop-view')).toBeVisible();
  await expect(page.locator('html')).not.toHaveAttribute('data-transitioning','true');
  await expect(page.locator('#app-navigation')).toBeHidden();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.screenshot({path:'test-results/improved-shop-mobile.png'});
});

test('mobile drawer traps focus, blocks background controls and focuses the destination',async({page})=>{
  await page.setViewportSize({width:390,height:844});await page.goto('/game.html#dice');
  await page.getByLabel('Open navigation',{exact:true}).click();
  await expect(page.getByLabel('Close navigation',{exact:true})).toBeFocused();
  expect(await page.locator('#main-content').evaluate((node:HTMLElement)=>node.inert)).toBe(true);
  await page.keyboard.press('Shift+Tab');await page.keyboard.press('Shift+Tab');
  await expect(page.locator('.top-nav [data-view-link="atlas"]')).toBeFocused();
  await page.keyboard.press('Tab');await expect(page.locator('.nav-brand-row .brand')).toBeFocused();
  await page.locator('.top-nav [data-view-link="characters"]').click();
  await expect(page.locator('#app-navigation')).toBeHidden();
  expect(await page.locator('#main-content').evaluate((node:HTMLElement)=>node.inert)).toBe(false);
  await expect(page.locator('#characters-view h1')).toBeFocused();
  await page.getByLabel('Open navigation',{exact:true}).click();
  await page.locator('.top-nav [data-view-link="characters"]').click();
  await expect(page.locator('#app-navigation')).toBeHidden();
});

test('long pages return to the top and portal has a usable skip link',async({page})=>{
  await page.goto('/game.html#shop');await page.evaluate(()=>window.scrollTo(0,1500));
  await page.getByRole('button',{name:'Back to top',exact:true}).click();
  await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBe(0);
  await expect(page.locator('#main-content')).toBeFocused();
  await page.route('**/npm/@supabase/**',route=>route.fulfill({body:''}));
  await page.goto('/');await page.keyboard.press('Tab');
  await expect(page.getByRole('link',{name:'Skip to content',exact:true})).toBeFocused();
  await page.keyboard.press('Enter');await expect(page.locator('#portal-main')).toBeFocused();
});

test('music recovers from a failed download and supports seeking and mute',async({page})=>{
  await page.route('**/assets/audio/nebula.mp3',route=>route.abort());
  await page.goto('/game.html#dice');await page.getByLabel('Music settings').click();
  await page.getByRole('button',{name:'Turn music on',exact:true}).click();
  await expect(page.locator('.audio-status')).toContainText(/unavailable|could not play/);
  await page.unroute('**/assets/audio/nebula.mp3');
  await page.getByRole('button',{name:'Turn music on',exact:true}).click();
  await expect(page.getByRole('button',{name:'Turn music off',exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Mute music',exact:true}).click();
  expect(await page.locator('audio').evaluate((audio:HTMLAudioElement)=>audio.muted)).toBe(true);
  await page.getByLabel('Track position',{exact:true}).fill('20');
  await expect.poll(()=>page.locator('audio').evaluate((audio:HTMLAudioElement)=>audio.currentTime)).toBeGreaterThanOrEqual(20);
  await page.getByRole('button',{name:'Unmute music',exact:true}).click();
  expect(await page.locator('audio').evaluate((audio:HTMLAudioElement)=>audio.muted)).toBe(false);
});
