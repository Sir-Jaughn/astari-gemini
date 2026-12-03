// Catalogue-wide editorial pass. Keep every rule, number, restriction and trigger.
export function cleanDescription(value = '') {
  return String(value).replace(/\s+/g, ' ').trim()
    .replace(/\bHP \(Vitality\) \(Vitality\)/g, 'HP (Vitality)')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\bOn a successful check during a rest, restore (\d+) Vitality to one injured ally\./g,
      'During a rest, make a Medicine check to treat one injured ally. On success, restore $1 HP (Vitality).');
}

const purposes = {
  'Tools':'Task equipment for field work and maintenance.',
  'Cybernetics':'An installed augmentation for a physical Operator.',
  'Implants':'An installed augmentation for a physical Operator.',
  'Software':'A loadable software upgrade for a compatible core.',
  'Medical':'Medical equipment for treatment, recovery or casualty support.',
  'Survival':'Expedition equipment for working beyond a safe habitat.',
  'Field utilities':'Portable equipment for a specific field task.',
  'Components':'A component for repairs, fabrication or compatible equipment.',
};

export function refreshItemDescriptions(catalog) {
  for (const item of catalog) {
    const s = item.system;
    if (!s) continue;
    const text = cleanDescription(s.description);
    let context = '';
    if (s.fieldSupply) {
      // Supply descriptions already include exact recovery, timing and eligibility.
      s.description = text;
      continue;
    }
    if (item.type === 'weapon') {
      context = 'Use ' + (s.skill || (/melee/i.test(s.department || '') ? 'Melee' : 'Firearms')) + ' to attack at ' + (s.range || 'the listed') + ' range. ' +
        (s.damageDice ? 'On a hit, roll ' + s.damageDice + (s.damageType ? ' ' + s.damageType + ' damage' : ' damage') + '. ' : '') +
        'Pierce ' + (s.pierce || 0) + ' reduces applicable Armor before damage is applied.';
    } else if (item.type === 'armor') {
      context = 'Wear this suit for Armor ' + (s.rating || 0) + '. ' +
        (s.slots != null ? 'It provides ' + s.slots + ' equipment slots. ' : '') +
        'Use one worn suit’s Armor rating at a time.';
    } else if (s.tags?.startsWith('Ship module,')) {
      context = 'Install this module in the shipyard and meet its listed mounting and power requirements before using its effect.';
    } else if (item.type === 'ability' || item.type === 'program') {
      context = 'Requires level ' + (s.level || 1) + '. Spend ' + (s.cost || 0) + ' ' + (item.type === 'program' ? 'Bandwidth' : 'Focus') +
        ' and use the listed ' + (s.timing || (item.type === 'program' ? 'Operation' : 'Action')) + '.';
    } else {
      context = purposes[s.department] || 'Equipment for ' + (s.department || 'field operations').toLowerCase() + '.';
      if (s.requirement) context += ' Requires ' + String(s.requirement).replace(/[.!]$/, '') + '.';
    }
    // Idempotent so a catalogue refresh does not accumulate instructional copy.
    s.description = text.endsWith(context) ? text : [text, context].filter(Boolean).join(' ');
  }
  return catalog;
}
