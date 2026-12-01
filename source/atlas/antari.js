/** Apply current Antari canon after the original sector has been decrypted. */
export function completeAntariSector(payload) {
  const antari = payload.systems.filter(system => system.f === 4);
  if (!antari.length) return payload;

  const existing = antari.find(system => system.sun === 'Atos' || system.id === 'Atos' || system.worlds.some(world => world[0] === 'Aratos'));
  const template = existing || antari.find(system => system.cap) || antari[0];
  const x = (Math.min(...antari.map(system => system.x)) + Math.max(...antari.map(system => system.x))) / 2;
  const y = (Math.min(...antari.map(system => system.y)) + Math.max(...antari.map(system => system.y))) / 2;
  const system = existing || {
    id: 'Atos', x, y, f: 4, sub: template.sub,
    worlds: [],
  };
  const world = (name, role, artwork) => {
    const prior = system.worlds.find(planet => planet[0] === name);
    return prior ? prior.map((value, index) => index === 7 ? role : value) : [
      name, 'Survey details pending', 'Not catalogued.', 'Not catalogued.',
      'Not catalogued.', 'temperate', artwork, role, {},
    ];
  };
  const worlds = [
    world('Aratos', 'Antari homeworld', template.worlds[0][6]),
    world('Aivanar', 'Antari military planet', (template.worlds[1] || template.worlds[0])[6]),
    ...system.worlds.filter(planet => !['Aratos', 'Aivanar'].includes(planet[0])),
  ];
  const home = {...system, sun: 'Atos', stars: undefined, cap: true, role: 'Antari home system',
    note: 'The main system of the Antari. Aratos, their home planet, and Aivanar, their military planet, orbit the star Atos.', worlds};
  const systems = payload.systems.map(record => record === existing ? home : record.f === 4 ? {...record, cap: false} : record);
  const lanes = [...payload.lanes];
  if (!existing) {
    systems.push(home);
    // Connect the new home system to the existing sector without moving its worlds.
    const nearest = [...antari].sort((a, b) => Math.hypot(a.x-x, a.y-y) - Math.hypot(b.x-x, b.y-y)).slice(0, 2);
    lanes.push(...nearest.map(record => [home.id, record.id, false]));
  }
  return {...payload, systems, lanes};
}
