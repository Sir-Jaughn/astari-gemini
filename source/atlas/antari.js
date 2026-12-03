/** Apply current Antari canon after the original sector has been decrypted. */
export function completeAntariSector(payload) {
  const antari = payload.systems.filter((system) => system.f === 4);
  if (!antari.length) return payload;

  const existing = antari.find(
    (system) =>
      system.sun === "Atos" ||
      system.id === "Atos" ||
      system.worlds.some((world) => world[0] === "Aratos"),
  );
  const template = existing || antari.find((system) => system.cap) || antari[0];
  const isAbode = (system) => /\babode\b/i.test(system.id);
  const cluster = antari.filter(
    (system) => system !== existing && !isAbode(system),
  );
  const anchors = cluster.length ? cluster : [template];
  const minX = Math.min(...anchors.map((system) => system.x)),
    maxX = Math.max(...anchors.map((system) => system.x));
  const minY = Math.min(...anchors.map((system) => system.y)),
    maxY = Math.max(...anchors.map((system) => system.y));
  // Abode and a previously positioned Atos must not pull the cluster's center off-axis.
  const x = (minX + maxX) / 2,
    y = (minY + maxY) / 2;
  const radius = Math.max(300, (maxX - minX) / 2, (maxY - minY) / 2);
  const phase = record => (Math.atan2(record.y - y, record.x - x) + Math.PI * 2 / 3 + Math.PI * 2 + 1e-8) % (Math.PI * 2);
  const ordered = [...cluster].sort((a, b) => phase(a) - phase(b));
  const formation = new Map(ordered.map((record, index) => {
    const angle = -Math.PI * 2 / 3 + index * Math.PI * 2 / ordered.length;
    return [record.id, { x: Math.round((x + Math.cos(angle) * radius) * 1e6) / 1e6, y: Math.round((y + Math.sin(angle) * radius) * 1e6) / 1e6 }];
  }));
  const system = existing || {
    id: "Atos",
    x,
    y,
    f: 4,
    sub: template.sub,
    worlds: [],
  };
  const world = (name, role, artwork) => {
    const prior = system.worlds.find((planet) => planet[0] === name);
    return prior
      ? prior.map((value, index) => (index === 7 ? role : value))
      : [
          name,
          "Survey details pending",
          "Not catalogued.",
          "Not catalogued.",
          "Not catalogued.",
          "temperate",
          artwork,
          role,
          {},
        ];
  };
  const worlds = [
    world("Aratos", "Antari homeworld", template.worlds[0][6]),
    world(
      "Aivanar",
      "Antari military planet",
      (template.worlds[1] || template.worlds[0])[6],
    ),
    ...system.worlds.filter(
      (planet) => !["Aratos", "Aivanar"].includes(planet[0]),
    ),
  ];
  const home = {
    ...system,
    x,
    y,
    sun: "Atos",
    stars: undefined,
    cap: true,
    role: "Antari home system",
    note: "The main system of the Antari. Aratos, their home planet, and Aivanar, their military planet, orbit the star Atos.",
    worlds,
  };
  const systems = payload.systems.map((record) =>
    record === existing
      ? home
      : record.f === 4
        ? {
            ...record,
            cap: false,
            ...formation.get(record.id),
            ...(isAbode(record)
              ? { x: maxX + Math.max(300, (maxX - minX) * 0.65), y }
              : {}),
          }
        : record,
  );
  if (!existing) systems.push(home);
  const detached = new Set(antari.filter(isAbode).map((record) => record.id));
  const lanes = payload.lanes.filter(
    ([a, b]) =>
      !detached.has(a) && !detached.has(b) && a !== home.id && b !== home.id,
  );
  lanes.push(...cluster.map((record) => [home.id, record.id, false]));
  return { ...payload, systems, lanes };
}
