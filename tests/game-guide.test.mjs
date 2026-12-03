import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { extraStims, recoverySupplies } from '../source/game/field-supplies.js';
import { effectMarkup, powerGuide, equipmentGuide, skillGuide, roleGuides } from '../source/game/rules-guide.js';
import { grantBuffer } from '../source/game/temporary-health.js';
import { refreshItemDescriptions } from '../source/game/item-descriptions.js';
import catalogue from '../source/game/catalogue.js';

const source=fs.readFileSync('source/game/runtime.js','utf8');
const field=vm.runInNewContext(source.slice(source.indexOf('globalThis.AstariField ='),source.indexOf('globalThis.AstariMarket='))+'\nAstariField;', { extraStims, recoverySupplies, grantBuffer });
assert.equal(extraStims.length,20);
assert.equal(new Set(extraStims.map(item=>item.name)).size,20);
assert.equal(field.roster.filter(item=>item.system.department==='Stims').length,28);
for (const stim of extraStims) {
  const result=field.apply(stim.name,'crew','',5,1,{vitality:15,focus:4});
  assert.equal(result.activeStimRounds,stim.rounds);
  assert.equal(field.score({scores:{[stim.attribute]:45},activeStim:stim.name},stim.attribute),45+stim.bonus);
  assert.equal(field.score({scores:{[stim.attribute]:99},activeStim:stim.name},stim.attribute),100,'effective attribute cannot exceed 100');
  assert.throws(()=>field.apply(stim.name,'crew','Vector Stim',5,1,{vitality:15,focus:4}),/already active/);
}
for (const supply of recoverySupplies.filter(item=>!item.role)) {
  const result=field.apply(supply.name,'crew','',1,0,{vitality:15,focus:4});
  assert.equal(result.vitality,Math.min(15,1+supply.vitality),'each treatment applies the HP in its description, capped at maximum');
  assert.equal(field.apply(supply.name,'crew','',14,4,{vitality:15,focus:4}).vitality,15);
  assert.throws(()=>field.apply(supply.name,'ai','',1,0,{vitality:15,focus:4}),/Operator sheet/);
  assert.throws(()=>field.apply(supply.name,'crew','',0,0,{vitality:15,focus:4}),/downed/);
}
assert.equal(field.apply('Focus Recovery Pack','crew','',3,0,{vitality:15,focus:4}).vitality,5);
assert.equal(field.apply('Focus Recovery Pack','crew','',3,0,{vitality:15,focus:4}).focus,3);
for (const [name, hp] of [['Triage cuff',2],['Field splint',3],['Shock blanket',4]]) {
  assert.equal(field.apply(name,'crew','',1,0,{vitality:15,focus:4}).vitality,1+hp);
  const item=field.roster.find(item=>item.name===name);
  assert.equal(item.system.recoveryAmount,hp);
  assert.ok(item.system.description.includes('Restore '+hp+' HP'));
  assert.ok(!item.system.recoveryText.includes('0 HP'));
  assert.throws(()=>field.apply(name,'crew','',15,4,{vitality:15,focus:4}),/already full/);
}
assert.throws(()=>field.apply('Pulse wrap','crew','',15,4,{vitality:15,focus:4}),/already full/);
assert.ok(!effectMarkup('At Engaged, earn 2 degrees of success.').includes('of success of success'));
assert.ok(effectMarkup('Reduce the duration by 0.5 seconds. Then stop.').includes('0.5 seconds.'),'decimal values stay in the same instruction');
assert.ok(effectMarkup('<script>alert(1)</script>').includes('&lt;script&gt;'));
const sample={type:'program',system:{level:1,cost:2,timing:'Operation',description:'Choose one reachable relay.',skill:'Scan'}};
assert.ok(powerGuide(sample).some(([,value])=>value.includes('2 Bandwidth')));
assert.ok(equipmentGuide(field.roster.find(item=>item.name==='Pulse wrap')).some(([,value])=>value.includes('automatically')));
assert.ok(skillGuide({attribute:'Mind',use:'Treat an injury.',example:'Stabilize a casualty.'},'crew').some(([,value])=>value.includes('Stabilize a casualty.')));
assert.ok(roleGuides.overseer.some(([,value])=>value.includes('not an extra body')));
assert.equal(field.apply('Trauma-30 Auto-injector','crew','',1,0,{vitality:150,focus:4}).vitality,31);
assert.equal(field.apply('Regen-50 Trauma Injector','crew','',1,0,{vitality:150,focus:4}).vitality,51);
assert.equal(field.apply('Regen-50 Trauma Injector','crew','',140,0,{vitality:150,focus:4}).vitality,150);
const described=structuredClone(catalogue.catalog);
refreshItemDescriptions(described);
assert.ok(described.every(item=>item.system.description?.trim()),'every catalogue item has a description');
for (let i=0;i<described.length;i++) {
  // The editorial pass must retain all numbers from the original rules text.
  for (const value of catalogue.catalog[i].system.description.match(/\d+(?:\.\d+)?/g)||[]) {
    assert.ok(described[i].system.description.includes(value),described[i].name+' retains '+value);
  }
}
const once=JSON.stringify(described);
refreshItemDescriptions(described);
assert.equal(JSON.stringify(described),once,'description refresh is idempotent');
assert.equal(field.apply('Phoenix-100 Nanite Injector','crew','',1,0,{vitality:150,focus:4}).vitality,101);
assert.equal(field.apply('Integrity-100 Recovery Module','ai','',1,0,{integrity:150}).integrity,101);
assert.equal(field.apply('Aegis-30 Buffer Cell','crew','',1,0,{vitality:150,focus:4}).temporaryHP.value,30);
assert.throws(()=>field.apply('Aegis-30 Buffer Cell','crew','',1,0,{vitality:150,focus:4},{value:10,decay:5}),/cannot stack/);
console.log('PASS — 20 additional stims, all playable bonuses and durations, HP recovery, role restrictions and escaped plain-language guides.');
