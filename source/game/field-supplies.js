// Authoritative playable additions. All effects are supported by the field-supply engine.
export const extraStims = [
  {name:'Ironwake Stim',attribute:'Body',bonus:5,rounds:10,cost:30,purpose:'Sustained climbing, carrying and resisting exhaustion.'},
  {name:'Bulwark Stim',attribute:'Body',bonus:10,rounds:6,cost:45,purpose:'Hold a heavy load or force a hatch during a prolonged breach.'},
  {name:'Breaker Stim',attribute:'Body',bonus:15,rounds:3,cost:60,purpose:'A short burst of strength for Athletics, Brawl or Endure checks.'},
  {name:'Titan Stim',attribute:'Body',bonus:20,rounds:1,cost:55,purpose:'One decisive turn of physical exertion.'},
  {name:'Drift Stim',attribute:'Reflex',bonus:5,rounds:10,cost:30,purpose:'Steady coordination during a longer pursuit or EVA approach.'},
  {name:'Quickstep Stim',attribute:'Reflex',bonus:10,rounds:6,cost:45,purpose:'Maintain control during repeated movement and weapon checks.'},
  {name:'Needle Stim',attribute:'Reflex',bonus:15,rounds:3,cost:60,purpose:'Precise Firearms, Melee, Pilot or Sleight checks under pressure.'},
  {name:'Flash Stim',attribute:'Reflex',bonus:20,rounds:1,cost:55,purpose:'One turn of exceptionally precise movement or aim.'},
  {name:'Deepwatch Stim',attribute:'Mind',bonus:5,rounds:10,cost:30,purpose:'Sustain attention while examining a scene or monitoring sensors.'},
  {name:'Surveyor Stim',attribute:'Mind',bonus:10,rounds:6,cost:45,purpose:'Support repeated Notice, Science and Investigation checks.'},
  {name:'Lattice Stim',attribute:'Mind',bonus:15,rounds:3,cost:60,purpose:'Concentrate on urgent Medicine, Engineering or Intrusion work.'},
  {name:'Insight Stim',attribute:'Mind',bonus:20,rounds:1,cost:55,purpose:'One turn to solve an immediate technical or medical problem.'},
  {name:'Stillwater Stim',attribute:'Will',bonus:5,rounds:10,cost:30,purpose:'Keep a steady mind through a prolonged hazardous scene.'},
  {name:'Bastion Stim',attribute:'Will',bonus:10,rounds:6,cost:45,purpose:'Sustain Discipline or Channel checks through repeated pressure.'},
  {name:'Resolve-X Stim',attribute:'Will',bonus:15,rounds:3,cost:60,purpose:'A short period of stronger concentration and mental resistance.'},
  {name:'Defiance Stim',attribute:'Will',bonus:20,rounds:1,cost:55,purpose:'One turn to resist fear or complete a demanding Channel check.'},
  {name:'Warmvoice Stim',attribute:'Presence',bonus:5,rounds:10,cost:30,purpose:'Keep your voice and attention steady through a long negotiation.'},
  {name:'Rally Stim',attribute:'Presence',bonus:10,rounds:6,cost:45,purpose:'Maintain Command, Empathy or Influence under pressure.'},
  {name:'Silverline Stim',attribute:'Presence',bonus:15,rounds:3,cost:60,purpose:'A brief boost to urgent negotiation, deception or coordination.'},
  {name:'Sovereign Stim',attribute:'Presence',bonus:20,rounds:1,cost:55,purpose:'One decisive turn to deliver an order or make an appeal.'},
];

export const recoverySupplies = [
  {name:'Trauma-30 Auto-injector',vitality:30,cost:240,purpose:'A pocket-sized, single-dose medical injector. Portable; no bed or stationary equipment required.'},
  {name:'Phoenix-100 Nanite Injector',vitality:100,cost:850,purpose:'A sealed, single-dose advanced recovery injection for severe field injuries. Portable; no stationary equipment required.'},
  {name:'Rescue-30 Handheld Med-device',vitality:30,cost:280,purpose:'A palm-sized treatment device with one disposable sterile cartridge. One inventory unit is one preloaded treatment.'},
  {name:'Regen-100 Field Cartridge',vitality:100,cost:920,purpose:'A portable nanomedical applicator and one sealed treatment cartridge. One inventory unit is one complete treatment.'},
  {name:'Integrity-30 Repair Capsule',vitality:30,role:'ai',cost:240,purpose:'A portable diagnostic repair capsule for a powered, operative AI core. Restores Integrity instead of body HP.'},
  {name:'Integrity-100 Recovery Module',vitality:100,role:'ai',cost:850,purpose:'A portable, single-use restoration module for a powered, operative AI core. Restores Integrity instead of body HP.'},
  {name:'Aegis-30 Buffer Cell',temporaryHP:30,decay:5,role:'any',cost:160,purpose:'A wearable emitter cell that grants 30 temporary HP. It loses 5 remaining temporary HP at the end of each of your own turns.'},
  {name:'Bastion-100 Buffer Cell',temporaryHP:100,decay:20,role:'any',cost:480,purpose:'A portable heavy-duty emitter cell that grants 100 temporary HP. It loses 20 remaining temporary HP at the end of each of your own turns.'},
  {name:'Pulse wrap',vitality:4,cost:35,purpose:'A disposable pressure dressing that supports circulation.'},
  {name:'Seam pad',vitality:3,cost:25,purpose:'A single-use adhesive dressing for small cuts and abrasions.'},
  {name:'Recovery mesh',vitality:6,cost:60,purpose:'A sterile mesh pack for a conscious injured Operator.'},
  {name:'Stasis dressing',vitality:5,cost:50,purpose:'A sealed dressing that supports a damaged wound site.'},
  {name:'Foam bandage',vitality:4,cost:30,purpose:'An expanding, single-use bandage for field treatment.'},
  {name:'Med spring',vitality:3,focus:1,cost:45,purpose:'A disposable treatment cartridge that supports recovery and concentration.'},
];

export const medicalSupport = {
  'Triage cuff': ['Assessment tool', 'Check one patient’s pulse and injury signs with Medicine. On success, identify their most urgent visible injury and give the next First Aid check on that patient +10 equipment bonus this scene. Does not directly restore HP.'],
  'Field splint': ['Injury support', 'Spend an Action at Engaged range to brace an injured limb. A successful Medicine check lets the patient be moved without worsening that limb injury. Does not remove the injury condition or restore HP.'],
  'Shock blanket': ['Stabilization support', 'Spend an Action at Engaged range to wrap a casualty. Give one Medicine check to stabilize them +10 equipment bonus this scene. Does not restore HP or revive a Downed patient by itself.'],
  'Trauma cradle': ['Recovery station', 'During a rest, make one Medicine check for one injured passenger. On success, restore 4 Vitality. Once per patient per rest; record the check and adjust the patient’s Vitality on their sheet. The cradle is reusable.'],
};
