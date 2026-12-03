/** Clear presentation derived from the actual catalogue; this does not change rolls or permissions. */
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function explainText(text = '') {
  return String(text).replace(/\bTN\b/g,'target number (TN)').replace(/\bHP\b(?! \(Vitality\))/g,'HP (Vitality)')
    .replace(/\bEngaged\b/g,'Engaged (within reach)').replace(/\b2 degrees\b(?! of success)/g,'2 degrees of success');
}
export function ruleSteps(text = '') {
  return String(text).split(/(?<=[.!?])\s+(?=[A-Z0-9])/).map(line => line.trim()).filter(Boolean);
}
export function guideMarkup(rows, title = 'Use at the table') {
  return '<details class="rules-guide"><summary>'+escape(title)+'</summary><dl>'+rows.filter(([,value]) => value !== undefined && value !== '').map(([key,value])=>'<dt>'+escape(key)+'</dt><dd>'+escape(value)+'</dd>').join('')+'</dl></details>';
}
export function effectMarkup(text) {
  return '<div class="rules-effect"><strong>Effect</strong><ol>'+ruleSteps(text).map(step=>'<li>'+escape(explainText(step))+'</li>').join('')+'</ol></div>';
}
export function powerGuide(item) {
  const s=item.system, ai=item.type==='program', currency=ai?'Bandwidth':'Focus';
  return [
    ['Who can use it','Level '+s.level+' or higher. '+(s.classId?'Requires its listed class.':'Open to eligible '+(ai?'AI cores.':'Operators.'))],
    ['Spend',(s.cost || 0)+' '+currency+' and the listed '+(s.timing || (ai?'Operation':'Action'))+'. Follow any additional ammunition or equipment cost in the effect.'],
    ['Check',s.skill?'Roll '+s.skill+' when the effect calls for a check.':'Use the attack or skill named in the effect. If no check is named, follow the effect without adding one.'],
    ['Effect',explainText(s.description)],
    ['Resolve','Set roll prepares the dice; it does not choose a target or apply damage, healing, conditions, range, or scene limits. Record those outcomes on the affected sheets after resolving the roll.'],
    ['Limits','Follow the stated target, trigger and duration. Once per scene resets at a new scene; once per job resets at a new mission. An effect grants only the benefits it lists.'],
  ];
}
export function equipmentGuide(item, performance = '') {
  const s=item.system, module=s.tags?.startsWith('Ship module,');
  return [
    ['Purpose',explainText(s.description)],
    ['Performance',performance],
    ['Requires',s.requirement || 'Access to the equipment and a valid target for its effect.'],
    ['How to use',s.fieldSupply?'Use from the eligible character’s inventory. One dose or cell is consumed only after a valid use. The listed recovery, temporary HP or stim bonus is applied automatically.'
      :module?'Install in the shipyard first. Mounting blocks, power, condition and station requirements still apply. Resolve the stated effect when its trigger occurs.'
      :item.type==='weapon'?'Ready the weapon, select a legal target in range, then use Set attack. Roll to hit before damage; apply Pierce to Armor before subtracting Armor from damage.'
      :item.type==='armor'?'Wear the suit and use its protection in the relevant defense calculation. Carrying a spare does not add another Armor rating.'
      :'Read the effect, declare its target, and make the named check if required. Consumable charges, support effects and patient-based limits are recorded manually unless a Use button applies them.'],
    ['Recovery',s.recoveryText || (s.department==='Medical'?'Read the patient, check and recovery value in the effect. Rescue, air supply and decontamination equipment support treatment; they do not automatically heal HP.':'Not a healing item unless its effect explicitly restores a resource.')],
    ['Limits',s.fieldSupply?'Follow the listed role requirement. Recovery is capped at maximum. Temporary HP absorbs damage first, cannot stack, decays each own turn and expires at encounter end. One active stim at a time; stims do not raise maximum HP or grant extra actions.'
      :'Equipment bonuses do not stack with another equipment bonus on the same test. Use the selected grade’s performance and all restrictions in the effect.'],
  ];
}
export function skillGuide(skill, role) {
  return [
    ['Use it for',explainText(skill.use)],
    ['Roll',skill.attribute+' + training + valid modifiers. Roll d100 against the resulting target number; use the chosen dice method to resolve success and degrees.'],
    ['Example',skill.example || 'Describe a concrete task that matches this skill, agree on difficulty, then roll.'],
    ['On success','Achieve the declared task within the skill’s scope. Extra degrees add only the benefit specified by the action or agreed with the GM.'],
    ['Limits',role==='ai'?'You need an authorized or successfully breached route to the target. A successful skill roll does not create a connection or grant permanent control.':'You need access, time and any required tools. A trained skill does not replace equipment or automatically succeed.'],
  ];
}
export function componentGuide(module) {
  return [
    ['Effect',explainText(module[5])],
    ['Install',module[2]+' mounting blocks and '+module[3]+' available power. Check the selected hull and section before fitting it.'],
    ['Operate','Use the station or skill named in the effect. Fitting a component does not automatically activate it or roll its checks.'],
    ['Condition','The module must be online. Damage reduces condition by the selected grade’s listed wear; at 0% it is offline until repaired.'],
    ['Resolve','Record the listed damage, recovery, movement or other benefit after its trigger or check succeeds. Observe per-scene, per-leg and recharge limits.'],
  ];
}
export const roleGuides = {
  crew:[['Role','An Operator is the physical character. They use Vitality, Focus, carried equipment, skills and learned abilities.'],['Turn','Use the combat rules for Move, Action and Reaction. A stim or consumable recovery dose costs an Action.'],['Recovery','Use a healing supply while conscious. At 0 Vitality, use First Aid and the Downed rules; personal supplies cannot bypass them.'],['Start here','Choose a class and path, set training, review unlocked features, equip your inventory, then use Set roll or Set attack.']],
  ai:[['Role','An AI is a digital character. It uses Integrity and Bandwidth. Medical supplies for a body do not restore an AI’s Integrity.'],['Connections','Companion works through a linked host; Overwatch uses reachable systems and feeds. Isolation removes remote access.'],['Turn','Programs and core actions use their listed Operations or Reactions. A prepared roll does not automatically breach or seize a device.'],['Recovery','Use the AI recovery and Emergency Reboot rules with suitable powered diagnostic hardware.']],
  overseer:[['Role','Overseer is a duty assigned to an Operator or AI, not an extra body or an additional turn. Your original role’s resources and skills still apply.'],['At station','Work through your assigned station, authorized feeds and connected equipment. A sensor view is not physical reach to a casualty.'],['In the field','An Operator on Overseer duty can use their own carried stims and treatments. An AI Overseer cannot consume body medicine.'],['Station actions','Sensor fusion reads an accessible feed. Route overlay grants +10 to one ally’s next related movement check this scene. Relay recovery restores a working relay’s last feed for one round. Roll the listed role-specific skill and record the outcome.']],
};
