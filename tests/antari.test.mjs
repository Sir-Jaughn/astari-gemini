import assert from "node:assert/strict";
import { completeAntariSector } from "../source/atlas/antari.js";

const world = (name) => [
  name,
  "Temperate",
  "",
  "",
  "",
  "temperate",
  "../logo.svg",
  "Colony",
];
const ring = [
  ["Thesuun", 300, 100],
  ["Ithren", 600, 100],
  ["Sovael", 750, 360],
  ["Eneth", 600, 620],
  ["Veythar", 300, 620],
  ["Lumareth", 150, 360],
];
const payload = {
  systems: [
    ...ring.map(([id, x, y]) => ({
      id,
      x,
      y,
      f: 4,
      sub: 0,
      worlds: [world(id + " I")],
    })),
    {
      id: "Abode Sector",
      x: 860,
      y: 560,
      f: 4,
      sub: 0,
      worlds: [world("Abode I")],
    },
  ],
  lanes: [
    ...ring.map(([id], index) => [
      id,
      ring[(index + 1) % ring.length][0],
      false,
    ]),
    ["Sovael", "Abode Sector", false],
  ],
};
const before = structuredClone(payload);
const result = completeAntariSector(payload);
const home = result.systems.find((system) => system.id === "Atos");
const abode = result.systems.find((system) => system.id === "Abode Sector");
assert.equal(home.x, 450);
assert.equal(home.y, 360);
const vertices = result.systems.filter(system => ring.some(([id]) => id === system.id));
for (const vertex of vertices) {
  assert.ok(Math.abs(Math.hypot(vertex.x - home.x, vertex.y - home.y) - 300) < 1e-5, 'six equal-radius hexagon vertices');
  const neighbors = vertices.filter(other => other !== vertex && Math.abs(Math.hypot(other.x - vertex.x, other.y - vertex.y) - 300) < 1e-5);
  assert.equal(neighbors.length, 2, 'each vertex has two equal-length hexagon sides');
}
assert.ok(abode.x > 750 + 250);
assert.equal(
  result.lanes.filter(([a, b]) => a === abode.id || b === abode.id).length,
  0,
);
for (const [id] of ring)
  assert.equal(
    result.lanes.filter(
      ([a, b]) => (a === "Atos" && b === id) || (b === "Atos" && a === id),
    ).length,
    1,
  );
assert.equal(result.lanes.length, 12);
assert.deepEqual(
  home.worlds.map((planet) => planet[0]),
  ["Aratos", "Aivanar"],
);
assert.deepEqual(payload, before);
assert.deepEqual(completeAntariSector(result), result);
const misplaced = structuredClone(result);
const oldHome = misplaced.systems.find((system) => system.id === "Atos");
oldHome.x = 9999;
oldHome.y = -9999;
assert.deepEqual(
  completeAntariSector(misplaced).systems.find(
    (system) => system.id === "Atos",
  ),
  home,
);
console.log(
  "PASS — Atos centered, six hub connections, detached Abode, preserved catalogue, idempotent corrections.",
);
