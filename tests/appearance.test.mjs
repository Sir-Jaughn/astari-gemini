import assert from 'node:assert/strict';
import {bodyForms,aiForms,normalizeAppearance,normalizePresets,randomAppearance} from '../source/game/appearance-data.js';
import {renderAppearance} from '../source/game/appearance-visual.js';

assert.equal(bodyForms.length,10);assert.equal(aiForms.length,10);
const signatures=new Set();
for(const [family,forms]of [['body',bodyForms],['ai',aiForms]])for(const form of forms){
  const role=family==='ai'?'ai':'crew',appearance=normalizeAppearance({family,form:form.id,idle:'Off'},role);
  const svg=renderAppearance({role,appearance},{idPrefix:'asset'});
  // Geometry, not labels, ids, or recoloring, must distinguish each asset.
  const geometry=[...svg.matchAll(/<(?:path|circle|ellipse|polygon|rect)\b[^>]*(?:d|cx|points|x)="[^"]*"[^>]*>/g)].map(m=>m[0]).join('');
  assert(!signatures.has(geometry),'Each form needs distinct geometry: '+form.id);signatures.add(geometry);
  assert(svg.includes('data-form="'+form.id+'"'));
  assert.equal(svg,renderAppearance({role,appearance},{idPrefix:'asset'}),'Stable render ids prevent unnecessary dashboard replacement');
}
assert.equal(normalizeAppearance({accent:'violet',frame:'round'},'ai').form,'core');
const hostile=normalizeAppearance({primary:'" onload="alert(1)',form:'missing',height:900,opacity:-10,pattern:'<script>',showEquipment:'false'});
assert.equal(hostile.primary,'#234d66');assert.equal(hostile.height,1.3);assert.equal(hostile.opacity,.25);assert.equal(hostile.form,'human');assert.equal(hostile.showEquipment,true);
const presets=normalizePresets([{id:'safe',name:'Safe',appearance:hostile},{id:'safe',name:'Duplicate'},{id:'<script>'},null]);assert.equal(presets.length,1);
assert.equal(normalizePresets(Array.from({length:50},(_,i)=>({id:'p'+i}))).length,30);
for(let i=0;i<100;i++){const a=randomAppearance(i%2?'ai':'crew');assert((a.family==='ai'?aiForms:bodyForms).some(f=>f.id===a.form));assert(a.particles>=0&&a.particles<=40);}
const c={role:'crew',appearance:{showEquipment:true,showAugmentations:true},loadout:{armor:{name:'Scoutweave'}},weapons:[{name:'Knife'}],supplies:[{name:'Optic'}],augmentationSites:{Optic:'Head'}};
const equipped=renderAppearance(c,{idPrefix:'asset'}),hidden=renderAppearance({...c,appearance:{showEquipment:false,showAugmentations:false}},{idPrefix:'asset'});
assert(equipped.includes('data-overlay="armor"'));assert(equipped.includes('data-overlay="weapon"'));assert(equipped.includes('data-overlay="augmentation"'));
assert(!hidden.includes('data-overlay="armor"'));assert(!hidden.includes('data-overlay="weapon"'));assert(!hidden.includes('data-overlay="augmentation"'));
assert.notEqual(renderAppearance(c,{view:'front',idPrefix:'asset'}),renderAppearance(c,{view:'back',idPrefix:'asset'}));
console.log('PASS — 20 distinct form geometries, bounded schema, preset safety, stable rendering and cosmetic equipment visibility.');
