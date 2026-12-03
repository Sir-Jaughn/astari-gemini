const integer = value => Number.isFinite(Number(value)) ? Math.trunc(Number(value)) : 0;
export function normalizeBuffer(raw) {
  const value=Math.max(0,Math.min(100,integer(raw?.value)));
  if(!value)return {value:0,decay:0,source:''};
  return {value,decay:Math.max(1,Math.min(100,integer(raw?.decay)||5)),source:typeof raw?.source==='string'?raw.source.slice(0,90):'Temporary protection'};
}
export function grantBuffer(current, value, decay, source) {
  if(normalizeBuffer(current).value)throw Error('Temporary HP is already active. It cannot stack; use or clear the existing buffer first.');
  return normalizeBuffer({value,decay,source});
}
export function decayBuffer(current) {
  const buffer=normalizeBuffer(current);
  return normalizeBuffer({...buffer,value:buffer.value-buffer.decay});
}
/** Damage is the final amount after Armor and other reductions. */
export function absorbDamage(character, amount) {
  const damage=integer(amount);
  if(damage<1||damage>9999)throw Error('Enter damage from 1 to 9999, after Armor.');
  const buffer=normalizeBuffer(character.temporaryHP), absorbed=Math.min(buffer.value,damage);
  const key=character.role==='ai'?'integrity':'vitality';
  return {temporaryHP:normalizeBuffer({...buffer,value:buffer.value-absorbed}),resources:{...character.resources,[key]:Math.max(0,character.resources[key]-(damage-absorbed))}};
}
